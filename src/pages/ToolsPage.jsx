import { useNavigate } from 'react-router-dom'

export default function ToolsPage() {
  const navigate = useNavigate();

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <h1>Tools Hub</h1>
          <p>Your suite of automated lead generation utilities</p>
        </div>
      </header>

      <main className="page-content">
        <div className="cards-grid" style={{marginTop: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))'}}>
            
            {/* Maps Tool */}
            <div className="lead-card" style={{cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid var(--primary-light)'}} 
                 onClick={() => navigate('/search')}
                 onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                 onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{background: 'var(--primary)', color: 'white', display: 'inline-flex', padding: '10px', borderRadius: '8px', marginBottom: '1rem'}}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <h3>Google Maps Scraper</h3>
                <p style={{color: 'var(--text-soft)', fontSize: '0.88rem', marginTop: '0.5rem', marginBottom: '1.5rem'}}>
                    Dominate local search. Query any geographic region and extract massive lists of B2B locations, websites, and direct phone numbers.
                </p>
                <div style={{fontWeight: 600, color: 'var(--primary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px'}}>
                   Launch Tool →
                </div>
            </div>

            {/* Deep Domain Scanner Tool */}
            <div className="lead-card" style={{cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid var(--primary-light)'}} 
                 onClick={() => navigate('/tools/scanner')}
                 onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                 onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{background: '#8b5cf6', color: 'white', display: 'inline-flex', padding: '10px', borderRadius: '8px', marginBottom: '1rem'}}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                </div>
                <h3>Deep Domain Scanner</h3>
                <p style={{color: 'var(--text-soft)', fontSize: '0.88rem', marginTop: '0.5rem', marginBottom: '1.5rem'}}>
                    Feed in an array of generic business URLs. Our engine will spin up a headless browser, bypass dynamic loading, and mine hidden Emails and Social Profiles.
                </p>
                <div style={{fontWeight: 600, color: '#8b5cf6', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px'}}>
                   Launch Tool →
                </div>
            </div>

            {/* AI Outreach Generator */}
            <div className="lead-card" style={{cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid var(--primary-light)'}} 
                 onClick={() => navigate('/tools/outreach')}
                 onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                 onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{background: '#f59e0b', color: 'white', display: 'inline-flex', padding: '10px', borderRadius: '8px', marginBottom: '1rem'}}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </div>
                <h3>AI Outreach Generator</h3>
                <p style={{color: 'var(--text-soft)', fontSize: '0.88rem', marginTop: '0.5rem', marginBottom: '1.5rem'}}>
                    Generate cold call scripts, email outreach copy, and LinkedIn messages instantly using Gemini AI — personalized to each prospect.
                </p>
                <div style={{fontWeight: 600, color: '#f59e0b', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px'}}>
                   Launch Tool →
                </div>
            </div>

            {/* LinkedIn Placeholder */}
            <div className="lead-card" style={{opacity: 0.6}}>
                <div style={{background: '#64748b', color: 'white', display: 'inline-flex', padding: '10px', borderRadius: '8px', marginBottom: '1rem'}}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </div>
                <h3>LinkedIn Profiler</h3>
                <p style={{color: 'var(--text-soft)', fontSize: '0.88rem', marginTop: '0.5rem', marginBottom: '1.5rem'}}>
                    Connect your CRM to extract employee counts, HQ locations, and executive contacts from corporate profile links.
                </p>
                <div style={{fontWeight: 600, color: '#64748b', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px'}}>
                   Coming Soon
                </div>
            </div>

            {/* Yelp Placeholder */}
            <div className="lead-card" style={{opacity: 0.6}}>
                <div style={{background: '#64748b', color: 'white', display: 'inline-flex', padding: '10px', borderRadius: '8px', marginBottom: '1rem'}}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                </div>
                <h3>Yelp Directory Rip</h3>
                <p style={{color: 'var(--text-soft)', fontSize: '0.88rem', marginTop: '0.5rem', marginBottom: '1.5rem'}}>
                    Isolate local hospitality and restaurant sectors by scraping thousands of Yelp profiles by star-rating thresholds.
                </p>
                <div style={{fontWeight: 600, color: '#64748b', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px'}}>
                   Coming Soon
                </div>
            </div>

        </div>
      </main>
    </>
  )
}
