import { describe, test, expect } from 'vitest'
import { calcNutrition } from '../lib/generatePlan.js'

// 單元測試：直接測函式本身，不經過 API
describe('calcNutrition', () => {
  const profile = { sex: 'male', age: 25, height: 175, weight: 70, days: 3, hours: 1 }

  test('BMI = 體重 / 身高(公尺)²，四捨五入到小數第一位', () => {
    const { nutrition } = calcNutrition(profile, 'muscle')
    // 70 / (1.75 × 1.75) = 22.857...
    expect(nutrition.bmi).toBe(22.9)
  })

  test('基礎代謝用 Mifflin-St Jeor 公式', () => {
    const { nutrition } = calcNutrition(profile, 'muscle')
    // 男性：10 × 70 + 6.25 × 175 − 5 × 25 + 5 = 1673.75
    expect(nutrition.bmr).toBe(1674)
  })

  test('同樣的人，女性的基礎代謝比男性少 166 大卡', () => {
    const male = calcNutrition(profile, 'muscle').nutrition.bmr
    const female = calcNutrition({ ...profile, sex: 'female' }, 'muscle').nutrition.bmr
    // 公式的最後一項：男性 +5、女性 −161
    expect(male - female).toBe(166)
  })

  test('增肌的建議熱量比減脂高', () => {
    const muscle = calcNutrition(profile, 'muscle').nutrition.target
    const fatloss = calcNutrition(profile, 'fatloss').nutrition.target
    expect(muscle).toBeGreaterThan(fatloss)
  })

  test('建議熱量不會低於基礎代謝', () => {
    const { nutrition } = calcNutrition(profile, 'fatloss')
    expect(nutrition.target).toBeGreaterThanOrEqual(nutrition.bmr)
  })

  test('字串型別的數字也能正確計算', () => {
    const { nutrition } = calcNutrition({ ...profile, height: '175', weight: '70' }, 'muscle')
    expect(nutrition.bmi).toBe(22.9)
  })
})
