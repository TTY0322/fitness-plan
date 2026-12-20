import { describe, test, expect, vi, beforeEach } from 'vitest'
import request from 'supertest'

// 測試時不能真的呼叫 Gemini（要花錢、很慢、每次回答都不一樣）
// 所以把 generateAiPlan 換成假的函式，AiPlanError 則保留原本的
vi.mock('../lib/aiPlan.js', async (importOriginal) => {
  const actual = await importOriginal()
  return { ...actual, generateAiPlan: vi.fn() }
})

import app from '../app.js'
import { generateAiPlan, AiPlanError } from '../lib/aiPlan.js'

// 一份格式正確的 POST body
const validBody = {
  profile: { sex: 'male', age: 25, height: 175, weight: 70, days: 3, hours: 1 },
  goal: 'muscle',
  equipment: ['dumbbell', 'bench'],
}

// 假的 AI 回應：只要有菜單的欄位就好，內容不重要
const fakePlan = {
  splitName: '全身訓練 A / B / C',
  week: [],
  notes: [],
}

beforeEach(() => {
  // 每個測試開始前，把假函式重設成「成功回傳 fakePlan」
  generateAiPlan.mockReset()
  generateAiPlan.mockResolvedValue(fakePlan)
})

describe('GET /api/goals', () => {
  test('回傳 6 個健身目標', async () => {
    const res = await request(app).get('/api/goals')
    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(6)
  })

  test('用 id 拿單一目標', async () => {
    const res = await request(app).get('/api/goals/muscle')
    expect(res.status).toBe(200)
    expect(res.body.name).toBe('增肌增重')
  })

  test('id 不存在時回 404', async () => {
    const res = await request(app).get('/api/goals/xxx')
    expect(res.status).toBe(404)
    expect(res.body.error).toBe('找不到這個目標')
  })
})

describe('POST /api/plans 輸入驗證', () => {
  test('沒有 profile 時回 400', async () => {
    const res = await request(app).post('/api/plans').send({})
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('profile 是必填欄位')
  })

  test('天數超過 7 時回 400', async () => {
    const body = { ...validBody, profile: { ...validBody.profile, days: 99 } }
    const res = await request(app).post('/api/plans').send(body)
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('天數只能是 1 到 7 的整數')
  })

  test('goal 不存在時回 400', async () => {
    const res = await request(app).post('/api/plans').send({ ...validBody, goal: 'xxx' })
    expect(res.status).toBe(400)
  })

  test('器材 id 不存在時回 400', async () => {
    const res = await request(app).post('/api/plans').send({ ...validBody, equipment: ['laser'] })
    expect(res.status).toBe(400)
  })

  test('驗證失敗時不會呼叫 AI', async () => {
    await request(app).post('/api/plans').send({})
    expect(generateAiPlan).not.toHaveBeenCalled()
  })
})

describe('POST /api/plans AI 失敗', () => {
  // AI 失敗時 app.js 會 console.error，測試時先關掉，畫面比較乾淨
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  test('AI 回傳格式錯誤時回 502，請使用者再試一次', async () => {
    generateAiPlan.mockRejectedValue(new AiPlanError('格式不符'))
    const res = await request(app).post('/api/plans').send(validBody)
    expect(res.status).toBe(502)
    expect(res.body.error).toBe('AI 這次排出的菜單不完整，請再試一次')
  })

  test('其他錯誤（例如網路斷線）回 502，不洩漏詳細原因', async () => {
    generateAiPlan.mockRejectedValue(new Error('ECONNRESET 內部細節'))
    const res = await request(app).post('/api/plans').send(validBody)
    expect(res.status).toBe(502)
    expect(res.body.error).toBe('AI 教練暫時無法使用，請稍後再試')
    expect(JSON.stringify(res.body)).not.toContain('ECONNRESET')
  })
})

describe('菜單 CRUD 完整流程', () => {
  test('新增 → 查詢 → 改名 → 刪除', async () => {
    // 新增
    const created = await request(app).post('/api/plans').send(validBody)
    expect(created.status).toBe(201)
    expect(created.body.splitName).toBe('全身訓練 A / B / C')
    const id = created.body.id
    expect(generateAiPlan).toHaveBeenCalledWith(validBody.profile, 'muscle', ['dumbbell', 'bench'])

    // 列表裡找得到
    const list = await request(app).get('/api/plans')
    expect(list.status).toBe(200)
    expect(list.body.some(p => p.id === id)).toBe(true)

    // 用 id 查詢
    const one = await request(app).get(`/api/plans/${id}`)
    expect(one.status).toBe(200)
    expect(one.body.name).toBe(null)

    // 改名
    const renamed = await request(app).patch(`/api/plans/${id}`).send({ name: '我的增肌菜單' })
    expect(renamed.status).toBe(200)
    expect(renamed.body.name).toBe('我的增肌菜單')

    // 改名真的存進資料庫了
    const after = await request(app).get(`/api/plans/${id}`)
    expect(after.body.name).toBe('我的增肌菜單')

    // 刪除
    const deleted = await request(app).delete(`/api/plans/${id}`)
    expect(deleted.status).toBe(204)

    // 刪掉之後就找不到了
    const gone = await request(app).get(`/api/plans/${id}`)
    expect(gone.status).toBe(404)
  })

  test('改名時名字是空的回 400', async () => {
    const created = await request(app).post('/api/plans').send(validBody)
    const res = await request(app).patch(`/api/plans/${created.body.id}`).send({ name: '' })
    expect(res.status).toBe(400)
  })

  test('改名、刪除不存在的菜單回 404', async () => {
    const patch = await request(app).patch('/api/plans/999').send({ name: 'x' })
    expect(patch.status).toBe(404)
    const del = await request(app).delete('/api/plans/999')
    expect(del.status).toBe(404)
  })
})
