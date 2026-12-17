import { GoogleGenAI } from '@google/genai'
import { z } from 'zod'
import { EXERCISES } from '../data/exercises.js'
import { GOALS } from '../data/goals.js'
import { EQUIP_NAME, WEEKDAYS, MUSCLE, COMPOUND, calcNutrition } from './generatePlan.js'

const MODEL = 'gemini-3.8-flash'
const CARDIO_EQUIPMENT = ['treadmill', 'bike', 'rower', 'elliptical', 'jumpRope']

// AI 產生課表失敗時丟出這個錯誤，app.js 收到後回 502
export class AiPlanError extends Error {}

let defaultClient = null
function getClient() {
  // 第一次用到時才建立，server 啟動時不需要先有金鑰
  // 金鑰只從環境變數讀，不寫在程式碼裡
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('沒有設定環境變數 GEMINI_API_KEY')
  }
  if (!defaultClient) defaultClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  return defaultClient
}

// 只留下使用者的器材做得到的動作
function availableExercises(owned) {
  return EXERCISES.filter((ex) => ex.equip.every((id) => owned.has(id)))
}

// 每次請求動態產生 schema：動作 id 只能從「做得到的動作」裡選
function buildSchema(exerciseIds) {
  const Exercise = z.object({
    id: z.enum(exerciseIds),
    sets: z.number().int(),
    reps: z.string(),
    rest: z.string(),
  })
  const Session = z.object({
    day: z.enum(WEEKDAYS),
    title: z.string(),
    focus: z.string(),
    warmup: z.string(),
    format: z.string().nullable(),
    exercises: z.array(Exercise),
    cardio: z.object({ name: z.string(), minutes: z.number().int(), intensity: z.string() }).nullable(),
    cooldown: z.string(),
    estMinutes: z.number().int(),
  })
  return z.object({
    splitName: z.string(),
    sessions: z.array(Session),
    notes: z.array(z.string()),
  })
}

const SYSTEM_PROMPT = `你是一位專業、謹慎的健身教練，負責為使用者排一週的重量訓練菜單。

規則：
- 一律使用台灣繁體中文。
- 訓練天數必須「剛好」等於使用者指定的每週天數，每一天放在不同的星期，休息日盡量分散。
- 每次訓練的 estMinutes（熱身＋動作＋有氧＋緩和的總時間）不能超過使用者每次可運動的分鐘數。
- 動作只能從提供的清單中選，用清單裡的 id。同一天不要重複同一個動作。
- 依目標決定組數、次數與休息時間，例如：增肌 6–12 下、肌力 3–6 下、減脂與體能用較短的休息。
- reps 寫成「8–10 下」這種格式；標示「每側」的動作要寫「每側 8–10 下」；標示「計時」的動作寫秒數，例如「30–45 秒」。rest 寫成「60 秒」這種格式。
- 安全：BMI ≥ 27 或年齡 ≥ 55 歲時，有氧只能選低衝擊的方式（不能跳繩、跑步，用健身車、橢圓機、快走）；年齡 ≥ 55 歲或未滿 18 歲時，安排保守一點，不做極限重量，每組至少 6 下。
- 有氧只能使用使用者有的有氧器材；沒有的話用快走、開合跳這類徒手方式。不需要有氧的日子 cardio 給 null。
- format 是當天的訓練方式提示（例如循環訓練、超級組），沒有特別安排就給 null。
- splitName 是分化方式的名稱，例如「全身訓練 A / B」「上下半身分化」「推 / 拉 / 腿」。
- notes 寫 3–6 條給這位使用者的注意事項，要包含漸進超負荷的原則。不要做醫療診斷。`

function buildUserPrompt(profile, goal, nutrition, owned, exercises) {
  const cardio = CARDIO_EQUIPMENT.filter((id) => owned.has(id)).map((id) => EQUIP_NAME[id])
  const exerciseLines = exercises.map((ex) => {
    const tags = [MUSCLE[ex.pattern], COMPOUND.has(ex.pattern) ? '複合動作' : '孤立動作']
    if (ex.perSide) tags.push('每側')
    if (ex.timed) tags.push('計時')
    return `- ${ex.id}：${ex.name}（${tags.join('，')}）`
  })

  return `使用者資料：
- 性別：${profile.sex === 'male' ? '男' : '女'}
- 年齡：${profile.age} 歲
- 身高：${profile.height} 公分，體重：${profile.weight} 公斤，BMI：${nutrition.bmi}（${nutrition.bmiLabel}）
- 目標：${goal.name}（${goal.desc}）
- 每週訓練天數：${profile.days} 天
- 每次可運動時間：${Math.round(profile.hours * 60)} 分鐘
- 有氧器材：${cardio.length ? cardio.join('、') : '無'}

可以使用的動作：
${exerciseLines.join('\n')}

請排出這位使用者一週的訓練菜單。`
}

// zod schema 轉成 JSON Schema；拿掉 Gemini 用不到的 $schema 欄位
function toGeminiSchema(schema) {
  const { $schema, ...jsonSchema } = z.toJSONSchema(schema)
  return jsonSchema
}

// 檢查 AI 的內容：schema 只保證格式對，內容還是要自己驗證
function checkPlan(parsed, days) {
  if (parsed.sessions.length !== days) {
    throw new AiPlanError(`AI 排了 ${parsed.sessions.length} 天，但使用者要 ${days} 天`)
  }
  const usedDays = new Set(parsed.sessions.map((s) => s.day))
  if (usedDays.size !== days) {
    throw new AiPlanError('AI 把兩次訓練排在同一天')
  }
  for (const session of parsed.sessions) {
    if (session.exercises.length === 0) {
      throw new AiPlanError(`${session.day} 沒有任何動作`)
    }
    const ids = new Set(session.exercises.map((ex) => ex.id))
    if (ids.size !== session.exercises.length) {
      throw new AiPlanError(`${session.day} 有重複的動作`)
    }
  }
}

// 把 AI 回傳的動作 id 補上名稱、部位、器材、提示，組回原本 generatePlan 的格式
function toExercise({ id, sets, reps, rest }) {
  const ex = EXERCISES.find((e) => e.id === id)
  return {
    id,
    name: ex.name,
    muscle: MUSCLE[ex.pattern],
    equipment: ex.equip.length === 0 ? '徒手' : ex.equip.map((eid) => EQUIP_NAME[eid]).join(' + '),
    sets,
    reps,
    rest,
    tip: ex.tip,
  }
}

export async function generateAiPlan(rawProfile, goalId, equipmentIds, client) {
  client ??= getClient()
  const { profile, nutrition } = calcNutrition(rawProfile, goalId)
  const goal = GOALS.find((g) => g.id === goalId)
  const owned = new Set(equipmentIds)
  const exercises = availableExercises(owned)

  const schema = buildSchema(exercises.map((ex) => ex.id))
  const response = await client.models.generateContent({
    model: MODEL,
    contents: buildUserPrompt(profile, goal, nutrition, owned, exercises),
    config: {
      systemInstruction: SYSTEM_PROMPT,
      // 要求 AI 回傳符合 schema 的 JSON
      responseMimeType: 'application/json',
      responseJsonSchema: toGeminiSchema(schema),
    },
  })

  if (response.promptFeedback?.blockReason) {
    throw new AiPlanError(`AI 拒絕產生這份菜單（${response.promptFeedback.blockReason}）`)
  }
  const finishReason = response.candidates?.[0]?.finishReason
  if (finishReason === 'MAX_TOKENS') {
    throw new AiPlanError('AI 的回覆太長被截斷')
  }
  if (finishReason !== 'STOP') {
    throw new AiPlanError(`AI 沒有正常完成（${finishReason}）`)
  }

  // 不完全相信 AI：先確認是 JSON，再用同一個 schema 驗證一次
  let json
  try {
    json = JSON.parse(response.text)
  } catch {
    throw new AiPlanError('AI 回傳的不是 JSON')
  }
  const result = schema.safeParse(json)
  if (!result.success) {
    throw new AiPlanError('AI 回傳的格式不符合 schema')
  }
  const parsed = result.data
  checkPlan(parsed, profile.days)

  const week = WEEKDAYS.map((day) => {
    const session = parsed.sessions.find((s) => s.day === day)
    if (!session) return { day, session: null }
    return { day, session: { ...session, exercises: session.exercises.map(toExercise) } }
  })

  return {
    profile,
    goal,
    equipment: equipmentIds.map((id) => EQUIP_NAME[id]).filter(Boolean),
    splitName: parsed.splitName,
    nutrition,
    week,
    notes: parsed.notes,
    aiGenerated: true,
  }
}
