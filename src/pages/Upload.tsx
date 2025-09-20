import { useState } from 'react'
import { uploadPdf } from '../lib/api'
import s from '../app.module.css'

export default function Upload(){
  const [log,setLog]=useState('')
  const [preview,setPreview]=useState<any[]>([])
  const [busy,setBusy]=useState(false)

  const onFile = async (file: File) => {
    setBusy(true); setLog('Загрузка PDF...')
    try{
      const j = await uploadPdf(file)
      setPreview(j.preview || [])
      setLog(JSON.stringify(j, null, 2))
    }catch(e){
      setLog(String(e))
    }finally{
      setBusy(false)
    }
  }

  return (
    <div>
      <h1 className={s.h1}>Импорт PDF анализов</h1>
      <div className={s.card + ' ' + s.center + ' ' + s.dashed} style={{padding:'32px'}}>
        <input id="file" type="file" accept="application/pdf" style={{display:'none'}} onChange={e=>{
          const f = (e.target as HTMLInputElement).files?.[0]; if (f) onFile(f)
        }}/>
        <label htmlFor="file" className={s.btn}>{busy?'Обработка...':'Выберите PDF'}</label>
      </div>
      {preview.length>0&&(
        <div className={s.card+' '+s.tableWrap}>
          <div className={s.small} style={{fontWeight:600, marginBottom:8}}>Предпросмотр (первые 20)</div>
          <table>
            <thead><tr style={{background:'#f1f5f9', textAlign:'left'}}><th>Показатель</th><th>Значение</th><th>Ед.</th><th>Дата</th></tr></thead>
            <tbody>{preview.map((r,i)=>(<tr key={i}><td>{r.name}</td><td style={{fontWeight:600}}>{r.value}</td><td>{r.unit||'—'}</td><td>{r.date||'—'}</td></tr>))}</tbody>
          </table>
        </div>
      )}
      <pre className={s.card+' '+s.kbd} style={{whiteSpace:'pre-wrap', fontSize:12}}>{log}</pre>
    </div>
  )
}
