import { useQuery } from '@tanstack/react-query'
import {fetchHealth, fetchMetrics, fetchValues, Metric, ValuePoint} from '../lib/api'
import { useEffect, useMemo, useState } from 'react'
import { Line } from 'react-chartjs-2'
import { Chart, LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip } from 'chart.js'
import s from '../app.module.css'
Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip)

type Series = { metric: Metric; values: ValuePoint[] }

export default function Overview(){
  const { data, isLoading } = useQuery({ queryKey:['metrics'], queryFn: fetchMetrics })
  const metrics = data?.metrics || []
  const [series, setSeries] = useState<Series[]>([])

  // useEffect(()=>{(async()=>{
  //   const results: Series[] = []
  //   for (const m of metrics.slice(0,3)) {
  //     const { values } = await fetchValues(m.name, m.unit || '')
  //     results.push({ metric: m, values })
  //   }
  //   setSeries(results)
  // })()},[metrics])

  useEffect(() => {
    fetchHealth()
  }, []);

  const labels = useMemo(()=>{
    const dates = new Set<string>()
    series.forEach(s=> s.values.forEach(v=> dates.add(v.date.slice(0,10))))
    return Array.from(dates).sort()
  },[series])

  const chartData = useMemo(()=>({
    labels,
    datasets: series.map(s => ({
      label: `${s.metric.name}`,
      data: labels.map(d => s.values.find(v => v.date.slice(0,10)===d)?.value ?? null),
      tension: .35
    }))
  }),[labels, series])

  const lastDate = useMemo(()=>{
    const all = series.flatMap(s=>s.values)
    return all.length ? all.map(v=>v.date).sort().at(-1)!.slice(0,10) : '—'
  }, [series])

  return (
    <div>
      <h1 className={s.h1}>Обзор</h1>
      <div className={s.grid}>
        <div className={s.card}><div className={s.small}>Последняя дата</div><div className={s.big}>{lastDate}</div></div>
        <div className={s.card}><div className={s.small}>Показателей</div><div className={s.big}>{metrics.length||'—'}</div></div>
        <div className={s.card}><div className={s.small}>Всего измерений</div><div className={s.big}>{series.reduce((a,s)=>a+s.values.length,0)}</div></div>
      </div>
      <div className={s.card}>
        {isLoading? 'Загрузка...' : <Line height={120} data={chartData} options={{plugins:{legend:{position:'bottom'}},scales:{x:{grid:{display:false}}}}} />}
      </div>
    </div>
  )
}
