import React, { useEffect, useState } from 'react'
import ProgramRow from './ProgramRow'

const WEEK_DAYS = [
  { day: 'sunday', label: 'Sunday' },
  { day: 'monday', label: 'Monday' },
  { day: 'tuesday', label: 'Tuesday' },
  { day: 'wednesday', label: 'Wednesday' },
  { day: 'thursday', label: 'Thursday' },
  { day: 'friday', label: 'Friday' },
  { day: 'saturday', label: 'Saturday' }
]

export default function ProgramList({programs = [], setPrograms}){
  const [index, setIndex] = useState(new Date().getDay()) // 0 = Sunday

  // initialize programs to a seven-day array if empty or incomplete
  useEffect(()=>{
    const hasWeek = Array.isArray(programs) && programs.length === 7 && programs.every(d => d && d.day)
    if(!hasWeek){
      const merged = WEEK_DAYS.map(w => {
        const found = Array.isArray(programs) && programs.find(d => d && d.day === w.day)
        return found ? { ...w, label: found.label || w.label, notes: found.notes || '', programs: found.programs || [] } : { ...w, notes: '', programs: [] }
      })
      if(typeof setPrograms === 'function') setPrograms(merged)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function updateDay(dayIdx, updated){
    const copy = [...(programs||[])]
    copy[dayIdx] = updated
    setPrograms(copy)
  }

  function addProgramToDay(dayIdx){
    const p = { start: '00:00', end: '01:00', show_id: '', title: '', category: '', live: false }
    const copy = [...(programs||[])]
    copy[dayIdx] = { ...(copy[dayIdx]||{}), programs: [...((copy[dayIdx]||{}).programs||[]), p] }
    setPrograms(copy)
  }

  function updateProgram(dayIdx, progIdx, updated){
    const copy = [...(programs||[])]
    const day = { ...(copy[dayIdx]||{}) }
    const progs = [...(day.programs||[])]
    progs[progIdx] = updated
    day.programs = progs
    copy[dayIdx] = day
    setPrograms(copy)
  }

  function removeProgram(dayIdx, progIdx){
    const copy = [...(programs||[])]
    const day = { ...(copy[dayIdx]||{}) }
    const progs = [...(day.programs||[])]
    progs.splice(progIdx,1)
    day.programs = progs
    copy[dayIdx] = day
    setPrograms(copy)
  }

  function prev(){ setIndex((index + 6) % 7) }
  function next(){ setIndex((index + 1) % 7) }

  const day = (programs && programs[index]) || { day: WEEK_DAYS[index].day, label: WEEK_DAYS[index].label, notes: '', programs: [] }

  return (
    <section className="card">
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <h2>Programs</h2>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <button className="button secondary" onClick={prev} aria-label="Previous day">←</button>
          <div style={{fontWeight:700}}>{day.label || day.day}</div>
          <button className="button secondary" onClick={next} aria-label="Next day">→</button>
        </div>
      </div>

      <div style={{marginTop:12}}>
        <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
          <input value={day.label||''} onChange={e=>updateDay(index, {...day, label: e.target.value})} placeholder="Label" />
          <input value={day.notes||''} onChange={e=>updateDay(index, {...day, notes: e.target.value})} placeholder="Notes" />
          <button onClick={()=>addProgramToDay(index)} className="button secondary">Add Program</button>
        </div>

        <div style={{marginTop:12}}>
          {(day.programs||[]).map((p,j)=> (
            <ProgramRow 
              key={j} 
              program={p} 
              onChange={u=>updateProgram(index,j,u)} 
              onRemove={()=>removeProgram(index,j)} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}
