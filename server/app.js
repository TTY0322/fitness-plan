import express from 'express'
import cors from 'cors'
import { GOALS } from './data/goals.js'
import { EXERCISES } from './data/exercises.js'
import { EQUIPMENT_CATEGORIES, EQUIPMENT } from './data/equipment.js'
import { rateLimit } from 'express-rate-limit'
import { generateAiPlan, AiPlanError } from './lib/aiPlan.js'
import db from './db.js'

function isNumberInRange(value, min, max) {
  return Number.isFinite(value) && value >= min && value <= max
}

const app = express()
// Render 前面有一層 proxy，要信任它，rate limit 才拿得到使用者真正的 IP
app.set('trust proxy', 1)
app.use(express.json())
app.use(cors())

// 每次產生菜單都會呼叫 AI、要花錢，限制每個 IP 每小時最多 10 次
const planLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  message: { error: '產生菜單的次數太多了，請一小時後再試' },
})

app.get('/api/exercises', (req, res) => {
  const pattern = req.query.pattern
  if (pattern === undefined || pattern === '') {
    return res.json(EXERCISES)
  }
  const exercises = EXERCISES.filter(obj => obj.pattern === pattern)
  res.json(exercises)
})

app.get('/api/equipment', (req, res) => {
  res.json({ equipment_categories: EQUIPMENT_CATEGORIES, equipment: EQUIPMENT })
})

app.get('/api/goals', (req, res) => {
  res.json(GOALS)
})

app.get('/api/goals/:id', (req, res) => {
  const id = req.params.id
  const goal = GOALS.find(obj => obj.id === id)
  if (goal === undefined) {
    return res.status(404).json({ error: '找不到這個目標' })
  }
  res.json(goal)
})

app.post('/api/plans', planLimiter, async (req, res) => {
  const { profile, goal, equipment } = req.body || {}
  if (!profile) {
    return res.status(400).json({ error: 'profile 是必填欄位' })
  }
  if (!Number.isInteger(profile.days) || profile.days > 7 || profile.days < 1) {
    return res.status(400).json({ error: '天數只能是 1 到 7 的整數' })
  }
  if (!Number.isInteger(profile.age) || profile.age > 100 || profile.age < 10) {
    return res.status(400).json({ error: '歲數只能是 10 到 100 的整數' })
  }
  if (!isNumberInRange(profile.height, 100, 250)) {
    return res.status(400).json({ error: '身高只能是 100 到 250 公分' })
  }
  if (!isNumberInRange(profile.weight, 30, 300)) {
    return res.status(400).json({ error: '體重只能是 30 到 300 公斤' })
  }
  if (!isNumberInRange(profile.hours, 0.5, 3)) {
    return res.status(400).json({ error: '運動時間只能是 0.5 到 3 小時' })
  }
  if (profile.sex !== 'male' && profile.sex !== 'female') {
    return res.status(400).json({ error: '性別只能是男或女' })
  }

  const findGoal = GOALS.find(obj => obj.id === goal)
  if (findGoal === undefined) {
    return res.status(400).json({ error: 'goal 不是有效的健身目標' })
  }
  if (!Array.isArray(equipment)) {
    return res.status(400).json({ error: 'equipment 必須是陣列' })
  }
  if (!equipment.every(id => EQUIPMENT.some(obj => obj.id === id))) {
    return res.status(400).json({ error: '每一個 id 都必須是真的器材' })
  }
  let final
  try {
    final = await generateAiPlan(profile, goal, equipment)
  } catch (err) {
    // 詳細原因只記在 server 的 log，不回傳給前端
    console.error('AI 產生菜單失敗：', err)
    const message = err instanceof AiPlanError
      ? 'AI 這次排出的菜單不完整，請再試一次'
      : 'AI 教練暫時無法使用，請稍後再試'
    return res.status(502).json({ error: message })
  }
  const result = db.prepare('INSERT INTO plans (name, data) VALUES (?, ?)').run(null, JSON.stringify(final))
  const newPlan = {id: result.lastInsertRowid , ...final}
  res.status(201).json(newPlan)
})

app.get('/api/plans', (req, res) => {
  const rows = db.prepare('SELECT * FROM plans').all()
  const result = rows.map(row => ({ id: row.id, name: row.name, ...JSON.parse(row.data)}))
  res.json(result)
})

app.get('/api/plans/:id', (req, res) => {
  const id = Number(req.params.id)
  const row = db.prepare('SELECT * FROM plans WHERE id = ?').get(id)
  if (row === undefined) {
    return res.status(404).json({ error: '找不到這個菜單' })
  }
  res.json({ id: row.id, name: row.name, ...JSON.parse(row.data)})
})

app.patch('/api/plans/:id', (req, res) => {
  const id = Number(req.params.id)
  const row = db.prepare('SELECT * FROM plans WHERE id = ?').get(id)
  if (row === undefined) {
    return res.status(404).json({ error: '找不到這個菜單' })
  }
  const {name} = req.body || {}
  if(typeof name !== 'string' || !name){
    return res.status(400).json({ error: '菜單名稱不能是空的' })
  }
  db.prepare('UPDATE plans SET name = ? WHERE id = ?').run(name, id)
  res.json({ id: row.id, name, ...JSON.parse(row.data)})
})

app.delete('/api/plans/:id', (req, res) => {
  const id = Number(req.params.id)
  const result = db.prepare('DELETE FROM plans WHERE id = ?').run(id)   
  if (result.changes === 0) {
    return res.status(404).json({ error: '找不到這個菜單' })
  }
  res.status(204).end()
})

export default app
