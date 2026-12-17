import { EQUIPMENT, EQUIPMENT_CATEGORIES } from '../data/equipment.js'
import EquipmentIcon from './EquipmentIcon.jsx'

export default function EquipmentStep({ value, onChange, onBack, onNext, loading }) {
  const selected = new Set(value)

  const toggle = (id) => {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    onChange([...next])
  }

  const toggleCategory = (catId) => {
    const ids = EQUIPMENT.filter((e) => e.category === catId).map((e) => e.id)
    const allOn = ids.every((id) => selected.has(id))
    const next = new Set(selected)
    ids.forEach((id) => (allOn ? next.delete(id) : next.add(id)))
    onChange([...next])
  }

  return (
    <section className="card">
      <h2 className="card__title">你的健身房有哪些器材？</h2>
      <p className="card__lead">
        點選所有你能使用的器材。沒有的器材不會出現在菜單裡；完全沒有器材也可以，會改用徒手動作。
      </p>

      <div className="toolbar">
        <span className="toolbar__count">已選 {selected.size} / {EQUIPMENT.length} 項</span>
        <button type="button" className="btn btn--small" onClick={() => onChange(EQUIPMENT.map((e) => e.id))}>
          全選
        </button>
        <button type="button" className="btn btn--small" onClick={() => onChange([])}>
          清除
        </button>
      </div>

      {EQUIPMENT_CATEGORIES.map((cat) => {
        const items = EQUIPMENT.filter((e) => e.category === cat.id)
        const allOn = items.every((e) => selected.has(e.id))
        return (
          <div key={cat.id} className="equip-group">
            <div className="equip-group__head">
              <h3>{cat.name}</h3>
              <button type="button" className="link-btn" onClick={() => toggleCategory(cat.id)}>
                {allOn ? '取消此類' : '全選此類'}
              </button>
            </div>
            <div className="equip-grid">
              {items.map((item) => {
                const on = selected.has(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`equip ${on ? 'equip--on' : ''}`}
                    aria-pressed={on}
                    onClick={() => toggle(item.id)}
                  >
                    <span className="equip__check" aria-hidden="true">✓</span>
                    <span className="equip__img">
                      <EquipmentIcon id={item.id} />
                    </span>
                    <span className="equip__name">{item.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}

      <div className="actions">
        <button type="button" className="btn" onClick={onBack}>上一步</button>
        <button type="button" className="btn btn--primary" onClick={onNext} disabled={loading} >
          {loading ? 'AI 教練排課中，約需 30 秒...' : '產生我的健身菜單'}
        </button>
      </div>
    </section>
  )
}
