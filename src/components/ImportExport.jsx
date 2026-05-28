import React from 'react'
import Validator from './Validator'

export default function ImportExport({channel, programs, setChannel, setPrograms}){
  function download(){
    // compute last_updated as ISO date (YYYY-MM-DD)
    const lastUpdated = new Date().toISOString().slice(0,10)
    const doc = {...channel, last_updated: lastUpdated, days: programs}
    // persist last_updated into current channel state so UI reflects it
    if(typeof setChannel === 'function') setChannel({...channel, last_updated: lastUpdated})

    const blob = new Blob([JSON.stringify(doc, null, 2)], {type:'application/json'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const dateStr = new Date().toISOString().slice(0,10).replace(/-/g,'')
    const filename = `epg-${channel.station || 'unknown'}-${dateStr}.json`
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  function importFile(e){
    const f = e.target.files[0]
    if(!f) return
    const reader = new FileReader()
    reader.onload = ()=>{
      try{
        const doc = JSON.parse(reader.result)
        setChannel({...channel,
          version:doc.version||channel.version,
          station:doc.station||channel.station,
          station_id:doc.station_id||channel.station_id,
          timezone:doc.timezone||channel.timezone,
          last_updated:doc.last_updated||channel.last_updated,
          source:doc.source||channel.source,
          contact:doc.contact||channel.contact,
          notes:doc.notes||channel.notes,
          metadata:doc.metadata||channel.metadata,
          shows:doc.shows||channel.shows
        })
        setPrograms(doc.days||[])
      }catch(err){
        alert('Invalid JSON')
      }
    }
    reader.readAsText(f)
  }

  function preview(){
    const doc = {...channel, days: programs}
    // print JSON to console (no in-app preview)
    console.log('EPG JSON preview:', JSON.stringify(doc, null, 2))
    alert('JSON printed to console')
  }

  return (
    <div className="card">
      <h2>Import / Export</h2>
      <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
        <button onClick={download} className="button">Download JSON</button>
        <button onClick={preview} className="button secondary">Print JSON to Console</button>
        <div>
          <label>Import JSON<input type="file" accept="application/json" onChange={importFile} /></label>
        </div>
      </div>

      <section style={{marginTop:18}}>
        <h3>Validation</h3>
        <Validator channel={channel} programs={programs} />
      </section>
    </div>
  )
}
