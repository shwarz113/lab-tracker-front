import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchMetrics, fetchValues, Metric } from '../lib/api'
import { Line } from 'react-chartjs-2'
import { Chart, LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip } from 'chart.js'
import s from '../app.module.css'
Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip)

export default function Trends(){
  const { data } = useQuery({ queryKey:['metrics'], queryFn: fetchMetrics })
  const metrics: Metric[] = data?.metrics || []
  const [idx,setIdx]=useState(0)
  const [values,setValues]=useState<{date:string; value:number}[]>([])

  useEffect(()=>{(async()=>{
    if(!metrics[idx]) return setValues([])
    const r = await fetchValues(metrics[idx].name, metrics[idx].unit||'')
    setValues(r.values || [])
  })()},[metrics,idx])

  const labels = useMemo(()=> values.map(v=>v.date.slice(0,10)), [values])
  const dataChart = useMemo(()=>({ labels, datasets:[{ label: metrics[idx]? `${metrics[idx].name} (${metrics[idx].unit||''})` : '—', data: values.map(v=>v.value), tension:.35 }] }),[labels,values,idx,metrics])

  return (
    <div>
      <h1 className={s.h1}>Тренды</h1>
      <div className={s.card}>
        <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:12}}>
          <span className={s.small}>Показатель:</span>
          <select value={idx} onChange={e=>setIdx(Number(e.target.value))}>
            {metrics.map((m,i)=>(<option key={m.id} value={i}>{m.name} ({m.unit||'—'})</option>))}
          </select>
        </div>
        <Line height={140} data={dataChart} options={{plugins:{legend:{position:'bottom'}},scales:{x:{grid:{display:false}}}}} />
      </div>
    </div>
  )
}
