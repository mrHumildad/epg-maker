import React, { useMemo } from 'react'

export default function ChannelForm({channel, setChannel}){
  function update(field, value){
    setChannel({...channel, [field]: value})
  }

  function updateMetadata(patch){
    const meta = {...(channel.metadata||{}) , ...(patch||{})}
    setChannel({...channel, metadata: meta})
  }

  function addCategory(){
    const categories = {...(channel.metadata && channel.metadata.categories ? channel.metadata.categories : {})}
    const key = 'cat_' + Date.now()
    categories[key] = 'New Category'
    updateMetadata({categories})
  }

  function updateCategoryKey(oldKey, newKey){
    if(!oldKey || !newKey || oldKey===newKey) return
    const categories = {...(channel.metadata && channel.metadata.categories ? channel.metadata.categories : {})}
    if(!(oldKey in categories)) return
    const val = categories[oldKey]
    delete categories[oldKey]
    categories[newKey] = val
    updateMetadata({categories})
    // if default_filler.category pointed to oldKey, update it
    const df = {...(channel.metadata && channel.metadata.default_filler ? channel.metadata.default_filler : {})}
    if(df.category === oldKey) df.category = newKey
    updateMetadata({categories, default_filler: df})
  }

  function updateCategoryLabel(key, label){
    const categories = {...(channel.metadata && channel.metadata.categories ? channel.metadata.categories : {})}
    categories[key] = label
    updateMetadata({categories})
  }

  function removeCategory(key){
    const categories = {...(channel.metadata && channel.metadata.categories ? channel.metadata.categories : {})}
    delete categories[key]
    const df = {...(channel.metadata && channel.metadata.default_filler ? channel.metadata.default_filler : {})}
    if(df.category === key) df.category = Object.keys(categories)[0] || ''
    updateMetadata({categories, default_filler: df})
  }

  function updateDefaultFiller(field, value){
    const df = {...(channel.metadata && channel.metadata.default_filler ? channel.metadata.default_filler : {})}
    df[field] = value
    updateMetadata({default_filler: df})
  }

  const categories = (channel.metadata && channel.metadata.categories) || {}
  const defaultFiller = (channel.metadata && channel.metadata.default_filler) || {title:'', category: Object.keys(categories)[0]||''}

  // timezone list (IANA) - use a curated subset for usability
  const timezones = useMemo(()=>[
    'UTC',
    'Europe/London',
    'Europe/Paris',
    'Europe/Madrid',
    'Europe/Berlin',
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Kolkata',
    'Australia/Sydney'
  ],[])

  return (
    <section className="card">
      <h2>Station</h2>
      <label>Station Name<input value={channel.station} onChange={e=>update('station', e.target.value)} /></label>
      <label>Station ID<input type="number" value={channel.station_id} onChange={e=>update('station_id', Number(e.target.value)||0)} /></label>
      <label>Timezone (IANA)
        <select value={channel.timezone||''} onChange={e=>update('timezone', e.target.value)}>
          <option value="">-- select timezone --</option>
          {timezones.map(t => (<option key={t} value={t}>{t}</option>))}
        </select>
      </label>

      <label>Source URL<input value={channel.source||''} onChange={e=>update('source', e.target.value)} placeholder="https://..." /></label>
      <label>Contact Email<input value={channel.contact||''} onChange={e=>update('contact', e.target.value)} placeholder="name@example.com" /></label>
      <label>Notes<textarea value={channel.notes||''} onChange={e=>update('notes', e.target.value)} /></label>

      <section>
        <h3>Metadata</h3>
        <div>
          <h4>Categories</h4>
          <button onClick={addCategory}>Add Category</button>
          <div>
            {Object.keys(categories).length===0 && <div>No categories defined</div>}
            {Object.keys(categories).map(key=>{
              return (
                <div key={key} style={{display:'flex',gap:8,alignItems:'center'}}>
                  <input value={key} onChange={e=>updateCategoryKey(key, e.target.value)} style={{width:150}} />
                  <input value={categories[key]||''} onChange={e=>updateCategoryLabel(key, e.target.value)} placeholder="Label" />
                  <button onClick={()=>removeCategory(key)}>Remove</button>
                </div>
              )
            })}
          </div>

          <h4>Default filler</h4>
          <label>Title<input value={defaultFiller.title||''} onChange={e=>updateDefaultFiller('title', e.target.value)} placeholder="Fallback title" /></label>
          <label>Category
            <select value={defaultFiller.category||''} onChange={e=>updateDefaultFiller('category', e.target.value)}>
              <option value="">-- select --</option>
              {Object.keys(categories).map(k=>(<option key={k} value={k}>{k} {categories[k] ? ` - ${categories[k]}` : ''}</option>))}
            </select>
          </label>
        </div>
      </section>
    </section>
  )
}