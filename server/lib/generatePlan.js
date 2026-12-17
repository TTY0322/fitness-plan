import { EXERCISES } from '../data/exercises.js'
import { EQUIPMENT } from '../data/equipment.js'
import { GOALS } from '../data/goals.js'

export const EQUIP_NAME = Object.fromEntries(EQUIPMENT.map((e) => [e.id, e.name]))
export const WEEKDAYS = ['週一', '週二', '週三', '週四', '週五', '週六', '週日']

// 多關節複合動作，用較重的組數次數安排
export const COMPOUND = new Set(['squat', 'hinge', 'lunge', 'hPush', 'vPush', 'hPull', 'vPull'])

export const MUSCLE = {
  squat: '腿・臀',
  hinge: '臀・大腿後側',
  lunge: '腿・臀（單側）',
  quadIso: '大腿前側',
  hamIso: '大腿後側',
  hPush: '胸・三頭',
  vPush: '肩膀',
  hPull: '背部厚度',
  vPull: '背部寬度',
  chestFly: '胸部',
  lateral: '肩膀側束',
  rearDelt: '肩膀後束',
  biceps: '二頭肌',
  triceps: '三頭肌',
  calves: '小腿',
  core: '核心',
}

// 每種訓練日要做的動作類型，越前面越重要；時間不夠時從後面開始刪
const TEMPLATES = {
  full: ['squat', 'hPush', 'hPull', 'hinge', 'vPush', 'vPull', 'lunge', 'core', 'lateral', 'biceps', 'triceps', 'calves'],
  // 全身 C 日換個重點順序，讓三天的內容不重複
  fullC: ['lunge', 'hPush', 'vPull', 'hinge', 'vPush', 'hPull', 'core', 'chestFly', 'rearDelt', 'biceps', 'triceps', 'calves'],
  upper: ['hPush', 'hPull', 'vPush', 'vPull', 'chestFly', 'lateral', 'biceps', 'triceps', 'rearDelt', 'core'],
  lower: ['squat', 'hinge', 'lunge', 'quadIso', 'hamIso', 'calves', 'core'],
  push: ['hPush', 'vPush', 'hPush', 'chestFly', 'lateral', 'triceps', 'triceps'],
  pull: ['vPull', 'hPull', 'hPull', 'rearDelt', 'biceps', 'biceps', 'core'],
  legs: ['squat', 'hinge', 'lunge', 'quadIso', 'hamIso', 'calves', 'core'],
}

const TEMPLATE_INFO = {
  full: { title: '全身訓練', focus: '全身主要肌群' },
  fullC: { title: '全身訓練', focus: '全身主要肌群' },
  upper: { title: '上半身', focus: '胸・背・肩・手臂' },
  lower: { title: '下半身', focus: '腿・臀・核心' },
  push: { title: '推日', focus: '胸・肩・三頭' },
  pull: { title: '拉日', focus: '背・後肩・二頭' },
  legs: { title: '腿日', focus: '腿・臀・核心' },
  recovery: { title: '主動恢復日', focus: '低強度有氧・核心・伸展' },
}

// 每週天數對應的分化方式：[模板, 變化版本]
const SPLITS = {
  1: [['full', 0]],
  2: [['full', 0], ['full', 1]],
  3: [['full', 0], ['full', 1], ['fullC', 2]],
  4: [['upper', 0], ['lower', 0], ['upper', 1], ['lower', 1]],
  5: [['push', 0], ['pull', 0], ['legs', 0], ['upper', 1], ['lower', 1]],
  6: [['push', 0], ['pull', 0], ['legs', 0], ['push', 1], ['pull', 1], ['legs', 1]],
  7: [['push', 0], ['pull', 0], ['legs', 0], ['recovery', 0], ['push', 1], ['pull', 1], ['legs', 1]],
}

const SPLIT_NAME = {
  1: '全身訓練',
  2: '全身訓練 A / B',
  3: '全身訓練 A / B / C',
  4: '上下半身分化',
  5: '推 / 拉 / 腿 + 上下半身',
  6: '推 / 拉 / 腿 × 2',
  7: '推 / 拉 / 腿 × 2 + 主動恢復日',
}

// 訓練日排在一週的哪幾天（0 = 週一），盡量讓休息日分散
const SCHEDULE = {
  1: [2],
  2: [0, 3],
  3: [0, 2, 4],
  4: [0, 1, 3, 4],
  5: [0, 1, 2, 4, 5],
  6: [0, 1, 2, 3, 4, 5],
  7: [0, 1, 2, 3, 4, 5, 6],
}

// 各目標的訓練參數
const GOAL_PARAMS = {
  muscle: {
    compound: { sets: 4, reps: '6–10 下', rest: '90–120 秒' },
    isolation: { sets: 3, reps: '10–15 下', rest: '60 秒' },
    minPerExercise: 9, cardioMin: 10, cardioMax: 20,
    cardioIntensity: '低強度：心跳約最大心率 60%，幫助恢復',
    kcalDelta: 300, proteinPerKg: 2.0,
  },
  fatloss: {
    compound: { sets: 3, reps: '10–12 下', rest: '60 秒' },
    isolation: { sets: 3, reps: '12–15 下', rest: '45 秒' },
    minPerExercise: 7, cardioMin: 25, cardioMax: 45,
    cardioIntensity: '中強度：微喘但還能說短句；每週可挑 1–2 天改做間歇',
    kcalDelta: -450, proteinPerKg: 2.2,
  },
  tone: {
    compound: { sets: 3, reps: '8–12 下', rest: '75 秒' },
    isolation: { sets: 3, reps: '12–15 下', rest: '60 秒' },
    minPerExercise: 8, cardioMin: 15, cardioMax: 30,
    cardioIntensity: '中強度：微喘但還能說短句',
    kcalDelta: -200, proteinPerKg: 2.0,
  },
  strength: {
    compound: { sets: 5, reps: '3–5 下', rest: '2–3 分鐘' },
    isolation: { sets: 3, reps: '8–10 下', rest: '90 秒' },
    minPerExercise: 12, cardioMin: 10, cardioMax: 15,
    cardioIntensity: '低強度：輕鬆的程度就好，避免影響力量恢復',
    kcalDelta: 200, proteinPerKg: 1.8,
  },
  endurance: {
    compound: { sets: 3, reps: '15–20 下', rest: '30–45 秒' },
    isolation: { sets: 3, reps: '15–20 下', rest: '30 秒' },
    minPerExercise: 6, cardioMin: 30, cardioMax: 60,
    cardioIntensity: '中高強度：可交替穩定有氧與間歇（例如 1 分鐘快、2 分鐘慢）',
    kcalDelta: 0, proteinPerKg: 1.6,
  },
  health: {
    compound: { sets: 3, reps: '10–12 下', rest: '60–90 秒' },
    isolation: { sets: 2, reps: '12–15 下', rest: '60 秒' },
    minPerExercise: 7, cardioMin: 20, cardioMax: 40,
    cardioIntensity: '中低強度：能邊運動邊聊天的程度',
    kcalDelta: 0, proteinPerKg: 1.4,
  },
}

const SESSION_FORMAT = {
  endurance: '循環訓練：依序完成每個動作各 1 組為一輪，共做 3 輪。動作之間休息 15–30 秒，每輪之間休息 1–2 分鐘。',
  fatloss: '可以把上下半身的動作兩兩配對成「超級組」連續做，縮短休息、提高熱量消耗。',
}

const CARDIO_TEXT = {
  treadmill: '跑步機（坡度快走或慢跑）',
  bike: '飛輪 / 健身車',
  rower: '划船機',
  elliptical: '橢圓機',
  jumpRope: '跳繩（跳 1 分鐘、休 30 秒）',
}

const roundTo5 = (n) => Math.max(0, Math.round(n / 5) * 5)
const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

function bmiLabel(bmi) {
  // 依台灣衛福部國健署標準
  if (bmi < 18.5) return '體重過輕'
  if (bmi < 24) return '健康體位'
  if (bmi < 27) return '過重'
  return '肥胖'
}

function activityMultiplier(weeklyHours) {
  if (weeklyHours <= 1) return 1.3
  if (weeklyHours <= 3) return 1.4
  if (weeklyHours <= 5) return 1.5
  if (weeklyHours <= 8) return 1.65
  return 1.8
}

function pickExercise(pattern, owned, used, variant) {
  const available = EXERCISES.filter(
    (e) => e.pattern === pattern && !used.has(e.id) && e.equip.every((id) => owned.has(id)),
  )
  if (available.length === 0) return null
  // 有器材版本時就不用徒手版本來輪替，避免 B 日變成較弱的動作
  let pool = available
  if (available[0].equip.length > 0) pool = available.filter((e) => e.equip.length > 0)
  pool = pool.slice(0, 3)
  return pool[variant % pool.length]
}

function cardioOptions(owned, lowImpact) {
  const order = lowImpact
    ? ['bike', 'elliptical', 'rower', 'treadmill']
    : ['rower', 'treadmill', 'bike', 'elliptical', 'jumpRope']
  const list = order.filter((id) => owned.has(id)).map((id) => CARDIO_TEXT[id])
  if (list.length > 0) return list
  return [lowImpact ? '快走（戶外或原地踏步）' : '開合跳、原地高抬腿、快走交替進行']
}

function formatExercise(ex, ctx) {
  const { params, goalId, cautious, short } = ctx
  const compound = COMPOUND.has(ex.pattern)
  const scheme = compound ? params.compound : params.isolation
  const bodyweight = ex.equip.length === 0

  let reps = scheme.reps
  if (compound && cautious && goalId === 'strength') reps = '6–8 下'
  if (bodyweight && (goalId === 'strength' || goalId === 'muscle')) reps = '做到力竭前 1–2 下'
  if (ex.perSide && !ex.timed) reps = `每側 ${reps}`
  if (ex.timed) reps = ex.timed

  return {
    id: ex.id,
    name: ex.name,
    muscle: MUSCLE[ex.pattern],
    equipment: bodyweight ? '徒手' : ex.equip.map((id) => EQUIP_NAME[id]).join(' + '),
    // 時間很短（30 分鐘內）時每個動作少做 1 組
    sets: short ? Math.max(2, scheme.sets - 1) : scheme.sets,
    reps,
    rest: scheme.rest,
    tip: ex.tip,
  }
}

function buildRecoverySession(ctx, index) {
  const used = new Set()
  const exercises = []
  for (let i = 0; i < 2; i++) {
    const ex = pickExercise('core', ctx.owned, used, i)
    if (!ex) break
    used.add(ex.id)
    exercises.push({ ...formatExercise(ex, ctx), sets: 3, rest: '45 秒' })
  }
  const cool = ctx.minutes <= 45 ? 5 : 10
  const cardioMinutes = clamp(roundTo5(ctx.minutes - 5 - cool - exercises.length * 4), 10, 40)
  return {
    ...TEMPLATE_INFO.recovery,
    warmup: '5 分鐘輕鬆走路或騎車',
    format: null,
    exercises,
    cardio: {
      name: ctx.cardio[index % ctx.cardio.length],
      minutes: cardioMinutes,
      intensity: '低強度：能邊運動邊說話的程度',
    },
    cooldown: `全身伸展與滾筒放鬆 ${cool} 分鐘`,
    estMinutes: 5 + exercises.length * 4 + cardioMinutes + cool,
  }
}

function buildSession(template, variant, ctx, index) {
  if (template === 'recovery') return buildRecoverySession(ctx, index)

  const { params, minutes } = ctx
  const warm = minutes <= 45 ? 5 : 10
  const cool = minutes <= 60 ? 5 : 10
  const perExercise = params.minPerExercise * (ctx.short ? 0.75 : 1)
  const slots = TEMPLATES[template]
  const minCount = minutes <= 30 ? 2 : 3

  // 先保留有氧時間；若連最少的重訓動作都排不下，就縮短有氧
  let cardioMinutes = Math.min(params.cardioMin, roundTo5(minutes * 0.35))
  const roomForMin = minutes - warm - cool - minCount * perExercise
  if (roomForMin < cardioMinutes) cardioMinutes = Math.max(0, Math.floor(roomForMin / 5) * 5)
  const strengthBudget = minutes - warm - cool - cardioMinutes
  const targetCount = clamp(Math.floor(strengthBudget / perExercise), minCount, slots.length)

  const used = new Set()
  const exercises = []
  for (const pattern of slots) {
    if (exercises.length >= targetCount) break
    const ex = pickExercise(pattern, ctx.owned, used, variant)
    if (!ex) continue
    used.add(ex.id)
    exercises.push(formatExercise(ex, ctx))
  }

  // 重訓排完還有多的時間，就加長有氧（不超過該目標上限，也不超過可用時間）
  const strengthMinutes = Math.round(exercises.length * perExercise)
  const leftover = minutes - warm - cool - strengthMinutes - cardioMinutes
  if (leftover >= 10) {
    const maxCardio = Math.max(params.cardioMax, cardioMinutes)
    cardioMinutes = Math.min(cardioMinutes + Math.floor(leftover / 5) * 5, maxCardio)
  }

  return {
    ...TEMPLATE_INFO[template],
    warmup: `${warm} 分鐘輕度有氧，加上動態伸展（手臂繞環、髖關節繞環、徒手深蹲各 10 下）`,
    format: SESSION_FORMAT[ctx.goalId] ?? null,
    exercises,
    cardio: cardioMinutes >= 5
      ? {
          name: ctx.cardio[index % ctx.cardio.length],
          minutes: cardioMinutes,
          intensity: params.cardioIntensity,
        }
      : null,
    cooldown: `${cool} 分鐘靜態伸展，今天練到的部位每個停留 20–30 秒`,
    estMinutes: warm + strengthMinutes + cardioMinutes + cool,
  }
}

function buildNutrition({ sex, age, height, weight, days, hours }, params) {
  const hM = height / 100
  const bmi = weight / (hM * hM)
  // Mifflin-St Jeor 公式
  const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161)
  const tdee = bmr * activityMultiplier(days * hours)
  const minKcal = sex === 'male' ? 1500 : 1200
  const target = Math.max(tdee + params.kcalDelta, bmr, minKcal)

  // BMI 偏高時以 BMI 27 的體重估算蛋白質，避免建議量過高
  const proteinWeight = bmi >= 30 ? 27 * hM * hM : weight
  const protein = params.proteinPerKg * proteinWeight
  const fat = (target * 0.25) / 9
  const carbs = Math.max(0, (target - protein * 4 - fat * 9) / 4)

  return {
    bmi: Math.round(bmi * 10) / 10,
    bmiLabel: bmiLabel(bmi),
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    target: Math.round(target / 10) * 10,
    protein: Math.round(protein),
    fat: Math.round(fat),
    carbs: Math.round(carbs),
  }
}

function buildNotes(profile, goalId, owned, nutrition) {
  const notes = []
  const { age, days } = profile
  const { bmi } = nutrition

  if (goalId === 'fatloss' && bmi < 18.5) {
    notes.push('你的 BMI 偏低，不建議再減脂。可以考慮把目標改成「增肌增重」或「維持健康」。')
  }
  if (goalId === 'muscle' && bmi >= 27) {
    notes.push('你的 BMI 偏高，建議先以「塑形」或「減脂」為主，等體脂下降後再增肌，效果會更好。')
  }
  if (bmi >= 27) {
    notes.push('有氧優先選擇健身車、橢圓機等低衝擊器材，減少膝蓋與腳踝的負擔。')
  }
  if (age >= 55) {
    notes.push('年紀較長者請放慢動作速度，先用輕重量熟悉動作。若有高血壓、心臟或關節問題，請先諮詢醫師。')
  }
  if (age < 18) {
    notes.push('青少年仍在發育，請避免挑戰極限重量，以正確動作與穩定進步為主，最好在教練或家長陪同下訓練。')
  }
  if (owned.size === 0) {
    notes.push('目前沒有選擇任何器材，菜單全部以徒手動作安排。之後有器材可以回到上一步重新產生。')
  } else if (owned.size <= 3) {
    notes.push('目前器材較少，部分動作以徒手或替代動作安排。')
  }
  if (days === 1) {
    notes.push('每週只練 1 天效果有限，習慣之後建議逐步增加到每週 2–3 天。')
  }
  if (days >= 6) {
    notes.push('訓練頻率很高，請確保每晚睡足 7–8 小時。若感到持續疲勞或關節痠痛，請多安排休息日。')
  }
  notes.push('漸進超負荷：當所有組數都能做到次數範圍的上限，下次把重量增加約 2.5–5%。')
  notes.push('重量的選擇：每組最後 1–2 下要有點吃力，但仍能維持正確姿勢。')
  return notes
}

export function generatePlan(rawProfile, goalId, equipmentIds) {
  const profile = {
    sex: rawProfile.sex,
    age: Number(rawProfile.age),
    height: Number(rawProfile.height),
    weight: Number(rawProfile.weight),
    days: Number(rawProfile.days),
    hours: Number(rawProfile.hours),
  }
  const params = GOAL_PARAMS[goalId]
  const owned = new Set(equipmentIds)
  const nutrition = buildNutrition(profile, params)
  const lowImpact = nutrition.bmi >= 27 || profile.age >= 55

  const ctx = {
    goalId,
    params,
    owned,
    minutes: profile.hours * 60,
    cautious: profile.age >= 55 || profile.age < 18,
    short: profile.hours <= 0.5,
    cardio: cardioOptions(owned, lowImpact),
  }

  const split = SPLITS[profile.days]
  // 同一種訓練日出現多次時，標題加上 A / B / C
  const titleCount = {}
  split.forEach(([t]) => {
    const title = TEMPLATE_INFO[t].title
    titleCount[title] = (titleCount[title] ?? 0) + 1
  })

  const sessions = split.map(([template, variant], i) => {
    const session = buildSession(template, variant, ctx, i)
    if (titleCount[session.title] > 1) session.title += ` ${'ABC'[variant]}`
    return session
  })

  const week = WEEKDAYS.map((day) => ({ day, session: null }))
  SCHEDULE[profile.days].forEach((dayIndex, i) => {
    week[dayIndex].session = { ...sessions[i], day: WEEKDAYS[dayIndex] }
  })

  return {
    profile,
    goal: GOALS.find((g) => g.id === goalId),
    equipment: equipmentIds.map((id) => EQUIP_NAME[id]).filter(Boolean),
    splitName: SPLIT_NAME[profile.days],
    nutrition,
    week,
    notes: buildNotes(profile, goalId, owned, nutrition),
  }
}

// 給 AI 版課表用：營養數據是公式計算，交給程式算，不交給 AI
export function calcNutrition(rawProfile, goalId) {
  const profile = {
    sex: rawProfile.sex,
    age: Number(rawProfile.age),
    height: Number(rawProfile.height),
    weight: Number(rawProfile.weight),
    days: Number(rawProfile.days),
    hours: Number(rawProfile.hours),
  }
  return { profile, nutrition: buildNutrition(profile, GOAL_PARAMS[goalId]) }
}
