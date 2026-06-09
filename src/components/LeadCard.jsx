export default function LeadCard({ lead, onSave, onRemove, isSaved }) {
  const hasWebsite = lead.website && lead.website !== 'No website' && lead.website !== 'N/A'
  let hostname = ''
  if (hasWebsite) {
    try { hostname = new URL(lead.website).hostname.replace('www.', '') } catch { hostname = lead.website }
  }

  const toggleSave = () => {
    if (isSaved) { onRemove?.(lead.id) } else { onSave?.(lead) }
  }

  return (
    <div className="lead-card">
      <div className="card-header">
        <h3 className="card-title">{lead.name}</h3>
        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          {lead.phone ? (
            <span className="badge badge-green">Verified</span>
          ) : (
            <span className="badge badge-gray">Partial</span>
          )}
          {onSave && (
            <button className="icon-btn-sm" onClick={toggleSave} title={isSaved ? 'Unsave' : 'Save contact'} style={{color: isSaved ? 'var(--accent)' : 'var(--text-xs)'}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </button>
          )}
        </div>
      </div>

      <div className="card-body">
        <div className="card-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span>{lead.address || 'Address not found'}</span>
        </div>

        {lead.phone && (
          <div className="card-row">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.574 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span>{lead.phone}</span>
          </div>
        )}

        {hasWebsite && (
          <div className="card-row">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <a href={lead.website} target="_blank" rel="noreferrer">{hostname}</a>
          </div>
        )}
      </div>

      <div className="card-footer">
        <a href={lead.link} target="_blank" rel="noreferrer">
          View on Maps
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
      </div>
    </div>
  )
}
