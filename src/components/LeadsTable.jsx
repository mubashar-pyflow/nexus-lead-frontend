export default function LeadsTable({ leads, onSave, onRemove, isContactSaved }) {
  return (
    <table className="leads-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Business Name</th>
          <th>Phone</th>
          <th>Address</th>
          <th>Website</th>
          <th>Maps</th>
          {onSave && <th></th>}
        </tr>
      </thead>
      <tbody>
        {leads.map((lead, i) => {
          const hasWebsite = lead.website && lead.website !== 'No website' && lead.website !== 'N/A'
          let hostname = ''
          if (hasWebsite) { try { hostname = new URL(lead.website).hostname.replace('www.', '') } catch { hostname = lead.website } }
          const saved = isContactSaved?.(lead.id)

          return (
            <tr key={lead.id}>
              <td style={{color: 'var(--text-xs)', fontWeight: 500}}>{i + 1}</td>
              <td style={{fontWeight: 600}}>{lead.name}</td>
              <td>{lead.phone ? lead.phone : <span style={{color: 'var(--text-xs)'}}>—</span>}</td>
              <td style={{maxWidth: 260, color: 'var(--text-soft)'}}>
                {lead.address && lead.address !== 'Address not found' ? lead.address : <span style={{color: 'var(--text-xs)'}}>—</span>}
              </td>
              <td>{hasWebsite ? <a href={lead.website} target="_blank" rel="noreferrer" className="table-link">{hostname}</a> : <span style={{color: 'var(--text-xs)'}}>—</span>}</td>
              <td><a href={lead.link} target="_blank" rel="noreferrer" className="table-link">Open</a></td>
              {onSave && (
                <td>
                  <button
                    className="icon-btn-sm"
                    onClick={() => saved ? onRemove?.(lead.id) : onSave?.(lead)}
                    title={saved ? 'Unsave' : 'Save'}
                    style={{color: saved ? 'var(--accent)' : 'var(--text-xs)'}}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                    </svg>
                  </button>
                </td>
              )}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
