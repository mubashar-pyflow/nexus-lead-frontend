import { useState } from 'react'
import StatsRow from '../components/StatsRow'
import LeadCard from '../components/LeadCard'
import LeadsTable from '../components/LeadsTable'
import { useSaveContact, useRemoveContact, useSavedContacts, useScrape } from '../hooks/useLeads'
import { useAddSearchHistory } from '../hooks/useHistory'
import { useAppStore } from '../store/appStore'

export default function SearchPage() {
  const { searchState, setSearchState } = useAppStore();
  const { category, location, limit, leads } = searchState;
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [viewMode, setViewMode] = useState('table')

  const { mutateAsync: scrapeMutation } = useScrape()
  const { data: savedContacts = [] } = useSavedContacts()
  const { mutate: saveContact } = useSaveContact()
  const { mutate: removeContact } = useRemoveContact()
  const { mutateAsync: addSearchHistory } = useAddSearchHistory()

  const isContactSaved = (id) => savedContacts.some(c => c.id === id)

  const handleSearch = async () => {
    if (!category || !location) {
      setError('Please enter both a category and location to begin.')
      return
    }
    setLoading(true)
    setError(null)
    setSearchState({ leads: [] })

    try {
      const data = await scrapeMutation({ category, location, limit: parseInt(limit, 10) })
      if (!data.success) throw new Error(data.error || 'Failed to fetch leads')

      setSearchState({ leads: data.data })
      // await the history so the UI doesn't race
      await addSearchHistory({ category, location, count: data.data.length }).catch(console.error)
    } catch (err) {
      setError(err.message || 'Error executing scrape')
    } finally {
      setLoading(false)
    }
  }

  const exportCSV = () => {
    if (leads.length === 0) return
    const headers = ['Name', 'Phone', 'Address', 'Website', 'Google Maps Link']
    const rows = leads.map(lead => [
      `"${(lead.name || '').replace(/"/g, '""')}"`,
      `"${lead.phone || ''}"`,
      `"${(lead.address || '').replace(/"/g, '""')}"`,
      `"${lead.website || ''}"`,
      `"${lead.link || ''}"`
    ])
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads-${category}-${location}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const saveAllLeads = () => {
    leads.forEach(lead => saveContact(lead))
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <h1>Search Leads</h1>
          <p>Find business leads from Google Maps</p>
        </div>
      </header>

      <main className="page-content">
        {/* Search Panel */}
        <div className="search-panel">
          <div className="search-row">
            <div className="field">
              <label htmlFor="s-category">Business Category</label>
              <input id="s-category" type="text" placeholder="Restaurants, Salons, Real Estate..."
                value={category} onChange={e => setSearchState({ category: e.target.value })}
                onKeyDown={e => e.key === 'Enter' && handleSearch()} disabled={loading} />
            </div>
            <div className="field">
              <label htmlFor="s-location">Location</label>
              <input id="s-location" type="text" placeholder="New York, London, Dubai..."
                value={location} onChange={e => setSearchState({ location: e.target.value })}
                onKeyDown={e => e.key === 'Enter' && handleSearch()} disabled={loading} />
            </div>
            <div className="field field-sm">
              <label htmlFor="s-limit">Limit</label>
              <input id="s-limit" type="number" min="1" max="100"
                value={limit} onChange={e => setSearchState({ limit: parseInt(e.target.value) || 1 })}
                onKeyDown={e => e.key === 'Enter' && handleSearch()} disabled={loading} />
            </div>
            <button className="btn-primary" onClick={handleSearch} disabled={loading}>
              {loading ? (
                <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{animation: 'spin 0.8s linear infinite'}}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Scanning...</>
              ) : (
                <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Generate Leads</>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="alert-error">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {error}
          </div>
        )}

        {leads.length > 0 && !loading && <StatsRow leads={leads} />}

        {loading && (
          <div className="results-panel">
            <div className="loading-state">
              <div className="spinner"></div>
              <h3>Scanning Google Maps</h3>
              <p>Scraping <strong>{category}</strong> in <strong>{location}</strong>. This may take a minute…</p>
              <div className="progress-bar"><div className="progress-bar-fill"></div></div>
            </div>
          </div>
        )}

        {leads.length > 0 && !loading && (
          <div className="results-panel">
            <div className="results-toolbar">
              <h2>{leads.length} leads found</h2>
              <div className="toolbar-actions">
                <button className="btn-outline" onClick={saveAllLeads} title="Save all leads to Contacts">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                  Save All
                </button>
                <div className="view-toggle">
                  <button className={viewMode === 'table' ? 'active' : ''} onClick={() => setViewMode('table')} title="Table view">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                  </button>
                  <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')} title="Grid view">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                  </button>
                </div>
                <button className="btn-outline" onClick={exportCSV}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Export CSV
                </button>
              </div>
            </div>
            {viewMode === 'table'
              ? <LeadsTable leads={leads} onSave={saveContact} onRemove={removeContact} isContactSaved={isContactSaved} />
              : <div className="cards-grid">{leads.map(lead => <LeadCard key={lead.id} lead={lead} onSave={saveContact} onRemove={removeContact} isSaved={isContactSaved(lead.id)} />)}</div>
            }
          </div>
        )}

        {!loading && leads.length === 0 && !error && (
          <div className="results-panel">
            <div className="empty-state">
              <div className="empty-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
              <h3>No leads yet</h3>
              <p>Enter a business category and location above to start discovering leads from Google Maps.</p>
            </div>
          </div>
        )}
      </main>
    </>
  )
}
