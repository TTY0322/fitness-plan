import { useEffect, useState } from 'react'
import PlanResult from './PlanResult.jsx'
import { API_URL } from '../api.js'
export default function MyPlans({ }) {
    const [plans, setPlans] = useState([])
    const [selected, setSelected] = useState(null)
    useEffect(() => {
        const loadPlans = async () => {
            const res = await fetch(API_URL + '/api/plans')
            const data = await res.json()
            setPlans(data)
        }
        loadPlans()   
    }, [])

        const handleDelete = async (id) => {
            const res = await fetch(API_URL +'/api/plans/' + id, {
                method:'DELETE'
            })
            setPlans(plans.filter(p => p.id !== id))
        }

        const handleRename = async (id) => {
            const newName =prompt('請輸入新的菜單名稱')
            if(!newName)return 
            const res = await fetch(API_URL + '/api/plans/' + id, {
                method:'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({'name' : newName}),
            })
            const data = await res.json()
            setPlans(plans.map(p => p.id === id ? data : p ))
        }

    // 有選菜單時，整個畫面換成 PlanResult
    if (selected) {
        return (
            <section>
                <button className="btn btn--small" onClick={() => setSelected(null)}>← 返回我的菜單</button>
                <h2>{selected.name || '未命名菜單'}</h2>
                <PlanResult plan={selected} />
            </section>
        )
    }

    return(
    <section>
        <h2>我的菜單</h2>
        {plans.map(p => (
            <div key={p.id}>
                {p.name || '未命名菜單'}:{p.splitName}
                <button className="btn btn--small" onClick={() => setSelected(p)}>查看</button>
                <button className="btn btn--small" onClick={() => handleDelete(p.id)}>刪除</button>
                <button className="btn btn--small" onClick={() => handleRename(p.id)}>重新命名</button>
            </div>
        ))}



     </section>) 
}

