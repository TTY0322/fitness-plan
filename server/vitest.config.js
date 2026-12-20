import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    env: {
      // 測試用記憶體裡的資料庫：每次跑測試都是空的，跑完就消失，不會弄髒 plans.db
      DB_FILE: ':memory:',
    },
  },
})
