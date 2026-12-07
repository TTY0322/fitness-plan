import Database from 'better-sqlite3'

const db = new Database('plans.db')

db.exec(`CREATE TABLE IF NOT EXISTS plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  data TEXT 
  )`)

export default db