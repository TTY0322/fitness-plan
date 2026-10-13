export default function StepIndicator({ steps, current, onSelect }) {
  return (
    <ol className="steps">
      {steps.map((label, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : 'todo'
        return (
          <li key={label} className={`step step--${state}`}>
            <button
              type="button"
              disabled={i >= current}
              onClick={() => onSelect(i)}
              aria-current={i === current ? 'step' : undefined}
            >
              <span className="step__num">{state === 'done' ? '✓' : i + 1}</span>
              <span className="step__label">{label}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}
