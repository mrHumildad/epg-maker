import React from 'react'

export default function ProgramRow({program, onChange, onRemove}){
  function update(field, value){
    onChange({...program, [field]: value})
  }

  return (
    <div className="program-row">
      <input value={program.start} onChange={e=>update('start', e.target.value)} placeholder="HH:MM" />
      <input value={program.end} onChange={e=>update('end', e.target.value)} placeholder="HH:MM" />
      <input value={program.show_id||''} onChange={e=>update('show_id', e.target.value)} placeholder="Show ID (reference)" />
      <input value={program.title||''} onChange={e=>update('title', e.target.value)} placeholder="Title (optional override)" />
      <input value={program.category||''} onChange={e=>update('category', e.target.value)} placeholder="Category" />
      <label>Live<input type="checkbox" checked={!!program.live} onChange={e=>update('live', e.target.checked)} /></label>
      <button onClick={onRemove}>Remove</button>
    </div>
  )
}
