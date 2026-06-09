export default function StatsRow({ leads }) {
  const totalLeads = leads.length
  const withPhone = leads.filter(l => l.phone && l.phone !== 'N/A' && l.phone !== '').length
  const withWebsite = leads.filter(l => l.website && l.website !== 'No website' && l.website !== 'N/A').length
  const withEmail = leads.filter(l => l.email && l.email !== 'N/A' && l.email !== '').length

  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="stat-icon blue">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <div className="stat-info">
          <h3>{totalLeads}</h3>
          <p>Total Leads</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon green">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.574 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </div>
        <div className="stat-info">
          <h3>{withPhone}</h3>
          <p>With Phone</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon amber">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        </div>
        <div className="stat-info">
          <h3>{withWebsite}</h3>
          <p>With Website</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon red">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        </div>
        <div className="stat-info">
          <h3>{withEmail}</h3>
          <p>With Email</p>
        </div>
      </div>
    </div>
  )
}
