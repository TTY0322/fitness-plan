import { useEffect, useMemo, useState } from 'react'
import StepIndicator from './components/StepIndicator.jsx'
import BasicInfoStep from './components/BasicInfoStep.jsx'
import GoalStep from './components/GoalStep.jsx'
import EquipmentStep from './components/EquipmentStep.jsx'
import PlanResult from './components/PlanResult.jsx'
import { generatePlan } from './lib/generatePlan.js'
import './App.css'

const STEPS = ['基本資料', '健身目標', '器材選擇', '我的菜單']
const STORAGE_KEY = 'fitness-plan-form-v1'
const EMPTY_FORM = {
  profile: { sex: '', age: '', height: '', weight: '', days: 3, hours: 1 },
  goal: '',
  equipment: [],
}

function loadForm() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_FORM
    const saved = JSON.parse(raw)
    return { ...EMPTY_FORM, ...saved, profile: { ...EMPTY_FORM.profile, ...saved.profile } }
  } catch {
    return EMPTY_FORM
  }
}

export default function App() {
  const [form, setForm] = useState(loadForm)
  const [step, setStep] = useState(0)

  // 記住使用者填過的資料，重新整理頁面不會不見
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
    } catch {
      // 無法存取 localStorage 時忽略即可
    }
  }, [form])

  const plan = useMemo(
    () => (step === 3 ? generatePlan(form.profile, form.goal, form.equipment) : null),
    [step, form],
  )

  const goTo = (next) => {
    setStep(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const update = (key) => (val) => setForm((f) => ({ ...f, [key]: val }))

  return (
    <div className="app">
      <header className="app__header">
        <h1>健身菜單產生器</h1>
        <p>填寫基本資料、選擇目標與器材，立即得到專屬於你的一週訓練計畫。</p>
      </header>

      <StepIndicator steps={STEPS} current={step} onSelect={goTo} />

      <main>
        {step === 0 && (
          <BasicInfoStep value={form.profile} onChange={update('profile')} onNext={() => goTo(1)} />
        )}
        {step === 1 && (
          <GoalStep value={form.goal} onChange={update('goal')} onBack={() => goTo(0)} onNext={() => goTo(2)} />
        )}
        {step === 2 && (
          <EquipmentStep
            value={form.equipment}
            onChange={update('equipment')}
            onBack={() => goTo(1)}
            onNext={() => goTo(3)}
          />
        )}
        {step === 3 && plan && (
          <PlanResult
            plan={plan}
            onEdit={goTo}
            onRestart={() => {
              setForm(EMPTY_FORM)
              goTo(0)
            }}
          />
        )}
      </main>
    </div>
  )
}
