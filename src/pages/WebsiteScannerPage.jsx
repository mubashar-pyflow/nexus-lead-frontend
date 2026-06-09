import { useScanWebsite } from '../hooks/useLeads'
import { useAppStore } from '../store/appStore'
import { useNavigate } from 'react-router-dom'

export default function WebsiteScannerPage() {
  const navigate = useNavigate();
  const { scannerState, setScannerState } = useAppStore();
  const { urls, results } = scannerState;

  const { mutateAsync: scanWebsite, isPending } = useScanWebsite()

  const handleScan = async () => {
    const urlList = urls.split('\n').map(u => u.trim()).filter(Boolean)
    if (urlList.length === 0) return

    setScannerState({ results: [] })
    
    // We execute sequentially to prevent overwhelming the puppeteer pool
    for (const url of urlList) {
      try {
        const response = await scanWebsite(url)
        if (response.success) {
            setScannerState({ results: [...useAppStore.getState().scannerState.results, { url, ...response.data }] })
        } else {
            setScannerState({ results: [...useAppStore.getState().scannerState.results, { url, error: 'Failed' }] })
        }
      } catch (e) {
        setScannerState({ results: [...useAppStore.getState().scannerState.results, { url, error: e.message }] })
      }
    }
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <button className="btn-outline" onClick={() => navigate('/tools')} style={{padding: '4px 10px', height:'auto', marginBottom: '10px', fontSize: '0.8rem'}}>
             ← Back to Tools
          </button>
          <h1>Deep Scraper</h1>
          <p>Extract direct emails and social links from generic websites</p>
        </div>
      </header>

      <main className="page-content">
        <div className="search-panel">
            <h3 style={{marginBottom: '1rem'}}>Bulk Website Scanner</h3>
            <p style={{fontSize: '0.85rem', color: 'var(--text-soft)', marginBottom: '1rem'}}>
                Enter up to 10 URLs (one per line) to recursively hunt for hidden Emails, Phone Numbers, and Social Media links.
            </p>
            <textarea 
                className="field" 
                style={{width: '100%', height: '150px', padding: '1rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--bg-card)', color: 'var(--text)', fontFamily: 'monospace'}}
                placeholder="https://example.com&#10;https://another.com"
                value={urls}
                onChange={e => setScannerState({ urls: e.target.value })}
                disabled={isPending}
            />
            <button className="btn-primary" onClick={handleScan} disabled={isPending} style={{marginTop: '1rem'}}>
               {isPending ? 'Scanning...' : 'Deep Scan URLs'}
            </button>
        </div>

        {results.length > 0 && (
            <div className="results-panel">
                <div className="results-toolbar">
                    <h2>Scan Results</h2>
                </div>
                <table className="leads-table">
                  <thead>
                    <tr>
                      <th>Website URL</th>
                      <th>Emails Found</th>
                      <th>Social Matches</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((r, i) => (
                      <tr key={i}>
                        <td style={{fontWeight: 600, maxWidth: '200px', overflow: 'hidden'}}>{r.url}</td>
                        <td>
                            {r.error ? <span style={{color: 'var(--danger)'}}>{r.error}</span> : 
                            r.emails?.length > 0 ? r.emails.map((e, j) => <div key={j} style={{color: 'var(--primary)'}}>{e}</div>) : <span style={{color: 'var(--text-soft)'}}>None</span>}
                        </td>
                        <td>
                            {r.error ? '—' : (
                                <div style={{display: 'flex', gap: '8px'}}>
                                    {r.socials?.linkedin && <a href={r.socials.linkedin} target="_blank" rel="noreferrer" style={{color: '#0077b5'}}>LinkedIn</a>}
                                    {r.socials?.twitter && <a href={r.socials.twitter} target="_blank" rel="noreferrer" style={{color: '#1da1f2'}}>Twitter</a>}
                                    {!r.socials?.linkedin && !r.socials?.twitter && <span style={{color: 'var(--text-soft)'}}>None</span>}
                                </div>
                            )}
                        </td>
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
