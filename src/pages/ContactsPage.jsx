import { useState } from 'react'
import { useSavedContacts, useRemoveContact, useUpdateContact, useScanWebsite } from '../hooks/useLeads'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/appStore'

export default function ContactsPage() {
  const navigate = useNavigate()
  const { setOutreachState } = useAppStore()
  const { data: savedContacts = [] } = useSavedContacts()
  const { mutate: removeContact } = useRemoveContact()
  const { mutate: updateContact } = useUpdateContact()
  const { mutateAsync: scanWebsite } = useScanWebsite()
  const [search, setSearch] = useState('')
  const [scanningId, setScanningId] = useState(null)

  const filtered = savedContacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.address || '').toLowerCase().includes(search.toLowerCase())
  )

  const triggerDeepScan = async (c) => {
    if (!c.website || c.website === 'No website' || c.website === 'N/A') return;
    setScanningId(c.id);
    try {
        const response = await scanWebsite(c.website);
        if (response.success && response.data) {
            const emails = response.data.emails?.join(', ') || 'None found';
            updateContact({ ...c, email: emails, socialMedia: response.data.socials });
        } else {
            updateContact({ ...c, email: 'None found' });
        }
    } catch (e) {
        alert("Deep Scan failed: " + e.message);
    } finally {
        setScanningId(null);
    }
  }

  const triggerAIOutreach = (c) => {
    setOutreachState({
        contactId: c.id,
        businessName: c.name || '',
        industry: c.category || '',
        location: c.address && c.address !== 'Address not found' ? c.address.split(',')[0] : '',
        website: c.website && c.website !== 'No website' && c.website !== 'N/A' ? c.website : '',
        ai_notes: c.ai_notes || {},
        results: c.ai_notes || { cold_call: null, email: null, linkedin: null }
    });
    navigate('/tools/outreach');
  }

  const exportContacts = () => {
    if (filtered.length === 0) return
    const headers = ['Name', 'Phone', 'Address', 'Website', 'Google Maps Link', 'Saved Date']
    const rows = filtered.map(c => [
      `"${(c.name || '').replace(/"/g, '""')}"`,
      `"${c.phone || ''}"`,
      `"${(c.address || '').replace(/"/g, '""')}"`,
      `"${c.website || ''}"`,
      `"${c.link || ''}"`,
      `"${new Date(c.savedAt).toLocaleDateString()}"`
    ])
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `contacts-${new Date().toISOString().slice(0,10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <h1>Contacts</h1>
          <p>{savedContacts.length} saved lead{savedContacts.length !== 1 ? 's' : ''}</p>
        </div>
      </header>

      <main className="page-content">
        {/* Search + Actions */}
        <div className="search-panel">
          <div className="search-row">
            <div className="field">
              <label htmlFor="c-search">Search Contacts</label>
              <input id="c-search" type="text" placeholder="Filter by name or address..."
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button className="btn-outline" onClick={exportContacts} disabled={filtered.length === 0}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Export All
            </button>
          </div>
        </div>

        {/* Contacts Table */}
        {filtered.length > 0 ? (
          <div className="results-panel">
            <div className="results-toolbar">
              <h2>Showing {filtered.length} contact{filtered.length !== 1 ? 's' : ''}</h2>
            </div>
            <table className="leads-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Contact Info</th>
                  <th>Address</th>
                  <th>Website</th>
                  <th>Saved</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, i) => {
                  const hasWebsite = c.website && c.website !== 'No website' && c.website !== 'N/A'
                  let hostname = ''
                  if (hasWebsite) { try { hostname = new URL(c.website).hostname.replace('www.', '') } catch { hostname = c.website } }

                  return (
                    <tr key={c.id}>
                      <td style={{color: 'var(--text-xs)', fontWeight: 500}}>{i + 1}</td>
                      <td style={{fontWeight: 600}}>{c.name}</td>
                      <td style={{fontSize: '0.85rem'}}>
                        <div>📞 {c.phone || <span style={{color: 'var(--text-xs)'}}>—</span>}</div>
                        {c.email ? (
                           <div style={{color: 'var(--primary)', marginTop: '4px'}}>✉️ {c.email}</div>
                        ) : hasWebsite ? (
                           <button className="btn-outline" 
                                   style={{fontSize: '0.7rem', padding: '2px 8px', marginTop: '4px', height: 'auto', border: '1px solid var(--primary)', color: 'var(--primary)'}}
                                   onClick={() => triggerDeepScan(c)}
                                   disabled={scanningId === c.id}>
                              {scanningId === c.id ? 'Scanning...' : '🔍 Deep Scan'}
                           </button>
                        ) : null}
                        <div style={{marginTop: '4px'}}>
                           <button className="btn-outline" 
                                   style={{fontSize: '0.7rem', padding: '2px 8px', height: 'auto', background: '#fef3c7', color: '#b45309', border: '1px solid #fcd34d'}}
                                   onClick={() => triggerAIOutreach(c)}>
                              🤖 AI Outreach
                           </button>
                        </div>
                      </td>
                      <td style={{maxWidth: 180, color: 'var(--text-soft)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>
                        {c.address && c.address !== 'Address not found' ? c.address : <span style={{color: 'var(--text-xs)'}}>—</span>}
                      </td>
                      <td style={{maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis'}}>
                        {hasWebsite ? <a href={c.website} target="_blank" rel="noreferrer" className="table-link">{hostname}</a> : <span style={{color: 'var(--text-xs)'}}>—</span>}
                        {c.socialMedia?.linkedin && <a href={c.socialMedia.linkedin} target="_blank" rel="noreferrer" style={{marginLeft: '8px'}}>in</a>}
                      </td>
                      <td style={{color: 'var(--text-xs)', fontSize: '0.82rem'}}>{new Date(c.savedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                      <td>
                        <button className="icon-btn-sm" onClick={() => removeContact(c.id)} title="Remove contact">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="results-panel">
            <div className="empty-state">
              <div className="empty-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
              </div>
              <h3>{search ? 'No matches found' : 'No saved contacts'}</h3>
              <p>{search ? 'Try adjusting your search filter.' : 'Save leads from the Search page to build your contact list.'}</p>
            </div>
          </div>
        )}
      </main>
    </>
  )
}
