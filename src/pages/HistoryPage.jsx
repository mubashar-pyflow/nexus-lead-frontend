import { useSearchHistory, useClearSearchHistory, useRemoveSearchHistory } from '../hooks/useHistory'

export default function HistoryPage() {
  const { data: searchHistory = [] } = useSearchHistory()
  const { mutate: clearSearchHistory } = useClearSearchHistory()
  const { mutate: removeSearchHistory } = useRemoveSearchHistory()

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <h1>Search History</h1>
          <p>{searchHistory.length} past search{searchHistory.length !== 1 ? 'es' : ''}</p>
        </div>
        {searchHistory.length > 0 && (
          <div className="topbar-right">
            <button className="btn-outline" onClick={clearSearchHistory} style={{color: 'var(--danger)'}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              Clear All
            </button>
          </div>
        )}
      </header>

      <main className="page-content">
        {searchHistory.length > 0 ? (
          <div className="results-panel">
            <div className="results-toolbar">
              <h2>All Searches</h2>
            </div>
            <table className="leads-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Results</th>
                  <th>Date & Time</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {searchHistory.map((h, i) => (
                  <tr key={h.id}>
                    <td style={{color: 'var(--text-xs)', fontWeight: 500}}>{i + 1}</td>
                    <td style={{fontWeight: 600}}>{h.category}</td>
                    <td style={{color: 'var(--text-soft)'}}>{h.location}</td>
                    <td><span className="badge badge-green">{h.count} leads</span></td>
                    <td style={{color: 'var(--text-xs)', fontSize: '0.82rem'}}>
                      {new Date(h.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td>
                      <button className="icon-btn-sm" onClick={() => removeSearchHistory(h.id)} title="Remove history record">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="results-panel">
            <div className="empty-state">
              <div className="empty-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <h3>No search history</h3>
              <p>Your past searches will appear here after you use the Search page.</p>
            </div>
          </div>
        )}
      </main>
    </>
  )
}
