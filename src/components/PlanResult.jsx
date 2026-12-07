const SEX_LABEL = { male: '男性', female: '女性' }

function Stat({ label, value, unit, note }) {
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <span className="stat__value">
        {value}
        {unit && <small> {unit}</small>}
      </span>
      {note && <span className="stat__note">{note}</span>}
    </div>
  )
}

function SessionCard({ session }) {
  return (
    <article className="session" id={`day-${session.day}`}>
      <header className="session__head">
        <div>
          <span className="session__day">{session.day}</span>
          <h3>{session.title}</h3>
          <span className="session__focus">{session.focus}</span>
        </div>
        <span className="session__time">約 {session.estMinutes} 分鐘</span>
      </header>

      <div className="phase">
        <span className="phase__tag">熱身</span>
        <p>{session.warmup}</p>
      </div>

      {session.format && <p className="session__format">💡 {session.format}</p>}

      <ol className="ex-list">
        {session.exercises.map((ex) => (
          <li key={ex.id} className="ex">
            <div className="ex__main">
              <span className="ex__name">{ex.name}</span>
              <span className="ex__muscle">{ex.muscle}</span>
            </div>
            <div className="ex__meta">
              <span className="ex__dose">{ex.sets} 組 × {ex.reps}</span>
              <span>休息 {ex.rest}</span>
              <span>{ex.equipment}</span>
            </div>
            {ex.tip && <p className="ex__tip">{ex.tip}</p>}
          </li>
        ))}
      </ol>

      {session.cardio && (
        <div className="phase">
          <span className="phase__tag phase__tag--cardio">有氧</span>
          <p>
            <strong>{session.cardio.name}</strong> {session.cardio.minutes} 分鐘
            <br />
            <span className="muted">{session.cardio.intensity}</span>
          </p>
        </div>
      )}

      <div className="phase">
        <span className="phase__tag phase__tag--cool">緩和</span>
        <p>{session.cooldown}</p>
      </div>
    </article>
  )
}

export default function PlanResult({ plan, onEdit, onRestart }) {
  const { profile, goal, nutrition: n, week, notes, splitName, equipment } = plan
  const sessions = week.filter((d) => d.session).map((d) => d.session)

  return (
    <section className="result">
      <div className="card">
        <div className="result__hero">
          <span className="goal__emoji" aria-hidden="true">{goal.emoji}</span>
          <div>
            <h2 className="card__title">你的{goal.name}菜單</h2>
            <p className="card__lead">
              {SEX_LABEL[profile.sex]}・{profile.age} 歲・{profile.height} 公分・{profile.weight} 公斤
              ・每週 {profile.days} 天・每次 {profile.hours < 1 ? '30 分鐘' : `${profile.hours} 小時`}
            </p>
            <p className="muted small">
              分化方式：{splitName}
              <br />
              可用器材：{equipment.length ? equipment.join('、') : '無（徒手訓練）'}
            </p>
          </div>
        </div>

        <h3 className="section-title">身體數據與每日飲食建議</h3>
        <div className="stats">
          <Stat label="BMI" value={n.bmi} note={n.bmiLabel} />
          <Stat label="基礎代謝" value={n.bmr.toLocaleString()} unit="大卡" />
          <Stat label="每日總消耗" value={n.tdee.toLocaleString()} unit="大卡" />
          <Stat label="建議攝取" value={n.target.toLocaleString()} unit="大卡" note="每日目標熱量" />
        </div>
        <div className="macros">
          <Stat label="蛋白質" value={n.protein} unit="克" />
          <Stat label="碳水化合物" value={n.carbs} unit="克" />
          <Stat label="脂肪" value={n.fat} unit="克" />
        </div>

        <h3 className="section-title">一週課表</h3>
        <div className="week">
          {week.map(({ day, session }) =>
            session ? (
              <a key={day} className="week__day week__day--train" href={`#day-${day}`}>
                <span className="week__name">{day}</span>
                <span className="week__title">{session.title}</span>
              </a>
            ) : (
              <div key={day} className="week__day">
                <span className="week__name">{day}</span>
                <span className="week__title">休息</span>
              </div>
            ),
          )}
        </div>
      </div>

      {sessions.map((s) => (
        <SessionCard key={s.day} session={s} />
      ))}

      <div className="card">
        <h3 className="section-title">給你的提醒</h3>
        <ul className="notes">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <p className="muted small">
          本菜單依一般原則自動產生，僅供參考。若有傷病、慢性疾病或懷孕，請先諮詢醫師或專業教練。
        </p>
      </div>

      <div className="actions no-print">
        {onEdit && (
          <>
            <button type="button" className="btn" onClick={() => onEdit(2)}>修改器材</button>
            <button type="button" className="btn" onClick={() => onEdit(0)}>修改資料</button>
          </>
        )}
        {onRestart && <button type="button" className="btn" onClick={onRestart}>全部重填</button>}
        <button type="button" className="btn btn--primary" onClick={() => window.print()}>列印 / 存成 PDF</button>
      </div>
    </section>
  )
}
