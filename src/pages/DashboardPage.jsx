
import StatsRow from '../components/StatsRow'
import LeadCard from '../components/LeadCard'
import LeadsTable from '../components/LeadsTable'
import { useSavedContacts } from '../hooks/useLeads'
import { useSearchHistory } from '../hooks/useHistory'

export default function DashboardPage() {
  const { data: savedContacts = [] } = useSavedContacts()
  const { data: searchHistory = [] } = useSearchHistory()

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <h1>Dashboard</h1>
          <p>Overview of your lead generation activity</p>
        </div>
      </header>

      <main className="page-content">
        {/* Quick Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon blue">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <div className="stat-info">
              <h3>{searchHistory.length}</h3>
              <p>Total Searches</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            </div>
            <div className="stat-info">
              <h3>{savedContacts.length}</h3>
              <p>Saved Contacts</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon amber">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.574 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div className="stat-info">
              <h3>{savedContacts.filter(c => c.phone && c.phone !== 'N/A').length}</h3>
              <p>With Phone</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
            <div className="stat-info">
              <h3>{savedContacts.filter(c => c.website && c.website !== 'No website' && c.website !== 'N/A').length}</h3>
              <p>With Website</p>
            </div>
          </div>
        </div>

        {/* Recent Searches */}
        <div className="results-panel" style={{marginBottom: '1.5rem'}}>
          <div className="results-toolbar">
            <h2>Recent Searches</h2>
          </div>
          {searchHistory.length > 0 ? (
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Results</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {searchHistory.slice(0, 5).map(h => (
                  <tr key={h.id}>
                    <td style={{fontWeight: 600}}>{h.category}</td>
                    <td style={{color: 'var(--text-soft)'}}>{h.location}</td>
                    <td><span className="badge badge-green">{h.count} leads</span></td>
                    <td style={{color: 'var(--text-xs)', fontSize: '0.82rem'}}>{new Date(h.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state" style={{padding: '3rem 2rem'}}>
              <div className="empty-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <h3>No searches yet</h3>
              <p>Head over to the Search page to start discovering leads.</p>
            </div>
          )}
        </div>

        {/* Recently Saved */}
        {savedContacts.length > 0 && (
          <div className="results-panel">
            <div className="results-toolbar">
              <h2>Recently Saved Contacts</h2>
              <span style={{fontSize: '0.82rem', color: 'var(--text-soft)'}}>{savedContacts.length} total</span>
            </div>
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Location</th>
                  <th>Saved</th>
                </tr>
              </thead>
              <tbody>
                {savedContacts.slice(0, 5).map(c => (
                  <tr key={c.id}>
                    <td style={{fontWeight: 600}}>{c.name}</td>
                    <td>{c.phone || <span style={{color: 'var(--text-xs)'}}>—</span>}</td>
                    <td style={{color: 'var(--text-soft)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{c.address || '—'}</td>
                    <td style={{color: 'var(--text-xs)', fontSize: '0.82rem'}}>{new Date(c.savedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </>
  )
}
