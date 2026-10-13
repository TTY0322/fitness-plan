import { GOALS } from '../data/goals.js'

export default function GoalStep({ value, onChange, onBack, onNext }) {
  return (
    <section className="card">
      <h2 className="card__title">你的健身目標</h2>
      <p className="card__lead">選一個最想達成的目標，菜單的組數、次數、休息與有氧比例都會依此調整。</p>

      <div className="goal-grid" role="radiogroup" aria-label="健身目標">
        {GOALS.map((g) => (
          <button
            key={g.id}
            type="button"
            role="radio"
            aria-checked={value === g.id}
            className={`goal ${value === g.id ? 'goal--on' : ''}`}
            onClick={() => onChange(g.id)}
          >
            <span className="goal__emoji" aria-hidden="true">{g.emoji}</span>
            <span className="goal__name">{g.name}</span>
            <span className="goal__desc">{g.desc}</span>
          </button>
        ))}
      </div>

      <div className="actions">
        <button type="button" className="btn" onClick={onBack}>上一步</button>
        <button type="button" className="btn btn--primary" disabled={!value} onClick={onNext}>
          下一步：選擇器材
        </button>
      </div>
    </section>
  )
}
