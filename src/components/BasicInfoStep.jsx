import { useState } from 'react'

const NUMBER_FIELDS = [
  { key: 'age', label: '年齡', unit: '歲', min: 12, max: 90, step: 1 },
  { key: 'height', label: '身高', unit: '公分', min: 120, max: 230, step: 0.1 },
  { key: 'weight', label: '體重', unit: '公斤', min: 30, max: 250, step: 0.1 },
]
const DAY_OPTIONS = [1, 2, 3, 4, 5, 6, 7]
const HOUR_OPTIONS = [0.5, 1, 1.5, 2, 2.5, 3]

function validate(v) {
  const errors = {}
  if (!v.sex) errors.sex = '請選擇性別'
  for (const f of NUMBER_FIELDS) {
    const n = Number(v[f.key])
    if (v[f.key] === '' || Number.isNaN(n)) errors[f.key] = `請輸入${f.label}`
    else if (n < f.min || n > f.max) errors[f.key] = `請輸入 ${f.min}–${f.max} 之間的數字`
  }
  return errors
}

export default function BasicInfoStep({ value, onChange, onNext }) {
  const [errors, setErrors] = useState({})
  const set = (key, val) => {
    onChange({ ...value, [key]: val })
    if (errors[key]) setErrors({ ...errors, [key]: undefined })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(value)
    setErrors(errs)
    if (Object.keys(errs).length === 0) onNext()
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2 className="card__title">基本資料</h2>
      <p className="card__lead">這些資料用來估算你的熱量需求，並決定每週的訓練安排。</p>

      <fieldset className="field">
        <legend>性別</legend>
        <div className="segmented">
          {[
            { id: 'male', label: '男性' },
            { id: 'female', label: '女性' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`chip ${value.sex === opt.id ? 'chip--on' : ''}`}
              aria-pressed={value.sex === opt.id}
              onClick={() => set('sex', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {errors.sex && <p className="error">{errors.sex}</p>}
      </fieldset>

      <div className="grid-3">
        {NUMBER_FIELDS.map((f) => (
          <label key={f.key} className="field">
            <span className="field__label">{f.label}</span>
            <span className={`input-wrap ${errors[f.key] ? 'input-wrap--error' : ''}`}>
              <input
                type="number"
                inputMode="decimal"
                min={f.min}
                max={f.max}
                step={f.step}
                value={value[f.key]}
                placeholder={f.key === 'age' ? '25' : f.key === 'height' ? '170' : '65'}
                onChange={(e) => set(f.key, e.target.value)}
              />
              <span className="input-unit">{f.unit}</span>
            </span>
            {errors[f.key] && <span className="error">{errors[f.key]}</span>}
          </label>
        ))}
      </div>

      <fieldset className="field">
        <legend>一週可以運動幾天？</legend>
        <div className="chips">
          {DAY_OPTIONS.map((d) => (
            <button
              key={d}
              type="button"
              className={`chip chip--square ${value.days === d ? 'chip--on' : ''}`}
              aria-pressed={value.days === d}
              onClick={() => set('days', d)}
            >
              {d} 天
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>運動的那幾天，平均每天可以運動多久？</legend>
        <div className="chips">
          {HOUR_OPTIONS.map((h) => (
            <button
              key={h}
              type="button"
              className={`chip ${value.hours === h ? 'chip--on' : ''}`}
              aria-pressed={value.hours === h}
              onClick={() => set('hours', h)}
            >
              {h < 1 ? '30 分鐘' : `${h} 小時`}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="actions">
        <span />
        <button type="submit" className="btn btn--primary">下一步：選擇目標</button>
      </div>
    </form>
  )
}
