import React, { useState } from 'react'

export default function ShowsList({shows = {}, setShows, categories, onAddCategory}){
  const [editingShowId, setEditingShowId] = useState(null) // show id for which we are adding new category
  const [newCategoryName, setNewCategoryName] = useState('') // temporary name for new category

  function updateShow(id, field, value){
    const copy = {...shows}
    copy[id] = {...(copy[id]||{}), [field]: value}
    setShows(copy)
  }

  function addShow(){
    const id = 's' + Date.now()
    setShows({...shows, [id]: {title:'New Show', category:''}})
  }

  function removeShow(id){
    const copy = {...shows}
    delete copy[id]
    setShows(copy)
  }

  function handleCategoryChange(showId, selectedValue){
    if(selectedValue === '__add_new__'){
      setEditingShowId(showId)
      setNewCategoryName('') // reset input
      return
    }
    // existing category selected
    updateShow(showId, 'category', selectedValue)
    // if we were in editing state, reset
    if(editingShowId === showId){
      setEditingShowId(null)
      setNewCategoryName('')
    }
  }

  function handleNewCategoryChange(e){
    setNewCategoryName(e.target.value)
  }

  function handleNewCategorySubmit(e, showId){
    e.preventDefault()
    const trimmed = newCategoryName.trim()
    if(!trimmed){
      setNewCategoryName('')
      return
    }
    // generate a unique key
    const key = `cat_${Date.now()}`
    // add category via callback
    onAddCategory(key, trimmed)
    // update the show's category to this new key
    updateShow(showId, 'category', key)
    // reset editing state
    setEditingShowId(null)
    setNewCategoryName('')
  }

  return (
    <section className="card">
      <h2>Shows (catalog)</h2>
      <button onClick={addShow} className="button secondary">Add Show</button>
      <div>
        {Object.keys(shows).map(id=>{
          const s = shows[id]
          const isEditing = editingShowId === id
          return (
            <div key={id} className="show-row" style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
              <input 
                value={s.title||''} 
                onChange={e=>updateShow(id,'title',e.target.value)} 
                placeholder="Title" 
                style={{flex:1,minWidth:120}}
              />
              {!isEditing ? (
                <select
                  value={s.category||''}
                  onChange={e=>handleCategoryChange(id, e.target.value)}
                  style={{minWidth:120}}
                >
                  <option value="">-- select category --</option>
                  {Object.entries(categories||{}).map(([key, label])=>(
                    <option key={key} value={key}>{label}</option>
                  ))}
                  <option value="__add_new__">+ Add new category</option>
                </select>
              ) : (
                <>
                  <input
                    value={newCategoryName}
                    onChange={handleNewCategoryChange}
                    onBlur={e=>handleNewCategorySubmit(e, id)}
                    onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault(); handleNewCategorySubmit(e, id)}}}
                    placeholder="New category name"
                    style={{minWidth:120}}
                  />
                  <button onClick={e=>{e.preventDefault(); handleNewCategorySubmit(e, id)}} className="button secondary" style={{marginLeft:4}}>Add</button>
                  <button onClick={()=>{setEditingShowId(null); setNewCategoryName('')}} className="button" style={{marginLeft:4}}>Cancel</button>
                </>
              )}
              <input 
                value={s.url||''} 
                onChange={e=>updateShow(id,'url',e.target.value)} 
                placeholder="URL (optional)" 
                style={{flex:1,minWidth:120}}
              />
              <button onClick={()=>removeShow(id)}>Remove</button>
            </div>
          )
        })}
      </div>
    </section>
  )
}