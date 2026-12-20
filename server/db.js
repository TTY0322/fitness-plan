import Database from 'better-sqlite3'

const db = new Database(process.env.DB_FILE || 'plans.db')

db.exec(`CREATE TABLE IF NOT EXISTS plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  data TEXT 
  )`)

export default db