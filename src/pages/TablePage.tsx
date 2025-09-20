import { useQuery } from '@tanstack/react-query'
import { fetchMetrics, fetchValues, Metric } from '../lib/api'
import { useEffect, useState } from 'react'
import s from '../app.module.css'

type Row = Metric & { date: string; value: number }

export default function TablePage(){
  const { data } = useQuery({ queryKey:['metrics'], queryFn: fetchMetrics })
  const metrics = data?.metrics || []
  const [rows,setRows]=useState<Row[]>([])

  useEffect(()=>{(async()=>{
    const all: Row[] = []
    await Promise.all(metrics.map(async m=>{
      const { values } = await fetchValues(m.name, m.unit||'')
      values.forEach(v=> all.push({ ...m, ...v } as Row))
    }))
    all.sort((a,b)=> a.date.localeCompare(b.date)); setRows(all);
  })()},[metrics])

  return (
    <div>
      <h1 className={s.h1}>Таблица показателей</h1>
      <div className={s.card+' '+s.tableWrap}>
        <table>
          <thead><tr style={{background:'#f1f5f9', textAlign:'left'}}>
            <th>Показатель</th><th>Значение</th><th>Ед.</th><th>Дата</th><th>Референс</th>
          </tr></thead>
          <tbody>
            {rows.map((r,i)=>{
              const inRef=(r.refLow==null||r.value>=r.refLow)&&(r.refHigh==null||r.value<=r.refHigh);
              return (
                <tr key={i} style={!inRef?{background:'#fee2e2'}:undefined}>
                  <td>{r.name}</td><td style={{fontWeight:600}}>{r.value}</td><td>{r.unit||'—'}</td>
                  <td>{r.date.slice(0,10)}</td><td>{(r.refLow??'—')}–{(r.refHigh??'—')}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
