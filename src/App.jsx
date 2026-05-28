import React, { useState } from 'react'
import ChannelForm from './components/ChannelForm'
import ProgramList from './components/ProgramList'
import ShowsList from './components/ShowsList'
import ImportExport from './components/ImportExport'

export default function App(){
  const [channel, setChannel] = useState({version:'2.0', station:'', station_id:1, timezone:'', last_updated:'', source:'', contact:'', notes:'', metadata:{
    categories: {
      "music": "Music",
      "sport": "Sports",
      "podcast": "Podcast",
      "talk-show": "Talk Show",
      "news": "News"
    }
  }, shows:{}})
  const [days, setDays] = useState([])
  const [activeTab, setActiveTab] = useState('station')

  const addCategory = (key, label) => {
    setChannel(prev => ({
      ...prev,
      metadata: {
        ...prev.metadata,
        categories: {
          ...prev.metadata.categories,
          [key]: label
        }
      }
    }))
  }

  return (
    <div className="app">
      <header>
        <h1>EPG Maker</h1>
        <div className="subtitle">Create and validate Electronic Program Guide files</div>
      </header>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'station' ? 'active' : ''}`} 
          onClick={() => setActiveTab('station')}
        >
          Station
        </button>
        <button 
          className={`tab ${activeTab === 'shows' ? 'active' : ''}`} 
          onClick={() => setActiveTab('shows')}
        >
          Shows
        </button>
        <button 
          className={`tab ${activeTab === 'programs' ? 'active' : ''}`} 
          onClick={() => setActiveTab('programs')}
        >
          Programs
        </button>
        <button 
          className={`tab ${activeTab === 'import-export' ? 'active' : ''}`} 
          onClick={() => setActiveTab('import-export')}
        >
          Import/Export
        </button>
      </div>

      <div className="tab-panel">
        {activeTab === 'station' && (
          <div>
            <ChannelForm channel={channel} setChannel={setChannel} />
          </div>
        )}
        {activeTab === 'shows' && (
          <div>
            <ShowsList 
              shows={channel.shows || {}} 
              setShows={(s)=>setChannel({...channel, shows:s})}
              categories={channel.metadata.categories}
              onAddCategory={addCategory}
            />
          </div>
        )}
        {activeTab === 'programs' && (
          <div>
            <ProgramList programs={days} setPrograms={setDays} />
          </div>
        )}
        {activeTab === 'import-export' && (
          <div>
            <ImportExport channel={channel} programs={days} setChannel={setChannel} setPrograms={setDays} />
          </div>
        )}
      </div>
    </div>
  )
}
