import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/appStore'
import { generateOutreach } from '../services/api'
import { useUpdateContact } from '../hooks/useLeads'

const TABS = [
  { key: 'cold_call', label: '📞 Cold Call Script', color: '#ef4444' },
  { key: 'email', label: '✉️ Email Outreach', color: '#3b82f6' },
  { key: 'linkedin', label: '💼 LinkedIn Message', color: '#0077b5' },
]

export default function AIOutreachPage() {
  const navigate = useNavigate()
  const { outreachState, setOutreachState, setOutreachResult } = useAppStore()
  const { contactId, businessName, industry, location, website, customContext, tone, goal, activeTab, results } = outreachState
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const { mutateAsync: updateContact, isPending: savingLead } = useUpdateContact()

  const handleGenerate = async (type) => {
    if (!businessName.trim()) {
      setError('Please enter a business name to generate outreach.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const response = await generateOutreach({
        type,
        businessName,
        industry,
        location,
        website,
        customContext,
        tone,
        goal
      })
      if (response.success) {
        setOutreachResult(type, response.data.content)
      } else {
        setError(response.error || 'Generation failed')
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to generate')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateAll = async () => {
    for (const tab of TABS) {
      await handleGenerate(tab.key)
    }
  }

  const handleSaveToLead = async () => {
    if (!contactId || !results[activeTab]) return;
    try {
        await updateContact({ 
            id: contactId, 
            ai_notes: {
                ...useAppStore.getState().outreachState.ai_notes,
                [activeTab]: results[activeTab] 
            }
        });
        alert('Script successfully saved to Contact!');
    } catch (e) {
        alert('Failed to save to contact: ' + e.message);
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  const currentTab = TABS.find(t => t.key === activeTab)

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <button className="btn-outline" onClick={() => navigate('/tools')} style={{padding: '4px 10px', height:'auto', marginBottom: '10px', fontSize: '0.8rem'}}>
             ← Back to Tools
          </button>
          <h1>AI Outreach Generator</h1>
          <p>Generate personalized cold call scripts, emails & LinkedIn messages using Gemini AI</p>
        </div>
      </header>

      <main className="page-content">
        {/* Prospect Input Form */}
        <div className="search-panel">
          <h3 style={{marginBottom: '1rem'}}>Prospect Details</h3>
          <div className="search-row">
            <div className="field">
              <label>Business Name *</label>
              <input type="text" placeholder="Acme Corp, Joe's Plumbing..."
                value={businessName}
                onChange={e => setOutreachState({ businessName: e.target.value })} />
            </div>
            <div className="field">
              <label>Industry</label>
              <input type="text" placeholder="Restaurant, Real Estate, SaaS..."
                value={industry}
                onChange={e => setOutreachState({ industry: e.target.value })} />
            </div>
            <div className="field">
              <label>Location</label>
              <input type="text" placeholder="New York, London..."
                value={location}
                onChange={e => setOutreachState({ location: e.target.value })} />
            </div>
          </div>
          <div className="search-row" style={{marginTop: '0.75rem'}}>
            <div className="field">
              <label>Website URL</label>
              <input type="text" placeholder="https://example.com"
                value={website}
                onChange={e => setOutreachState({ website: e.target.value })} />
            </div>
            <div className="field" style={{flex: 2}}>
              <label>Custom Context (optional)</label>
              <input type="text" placeholder="e.g. They just raised Series A, hiring 10 salespeople..."
                value={customContext}
                onChange={e => setOutreachState({ customContext: e.target.value })} />
            </div>
          </div>
          <div className="search-row" style={{marginTop: '0.75rem'}}>
            <div className="field">
              <label>AI Tone</label>
              <select value={tone} onChange={e => setOutreachState({ tone: e.target.value })} className="field" style={{padding: '0.65rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--bg-card)', color: 'var(--text)'}}>
                 <option value="Professional and authoritative">Professional & Authoritative</option>
                 <option value="Casual, friendly, and human">Casual & Friendly</option>
                 <option value="Direct, concise, no-fluff">Direct & No-Fluff</option>
                 <option value="Humorous and witty">Humorous & Witty</option>
              </select>
            </div>
            <div className="field">
              <label>Ultimate Goal (Call to Action)</label>
              <select value={goal} onChange={e => setOutreachState({ goal: e.target.value })} className="field" style={{padding: '0.65rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--bg-card)', color: 'var(--text)'}}>
                 <option value="Book a 15-minute discovery call">Book a 15-minute Call</option>
                 <option value="Ask an open-ended question to start a conversation">Start a Conversation Context</option>
                 <option value="Ask them to reply simply with 'Yes' for more info">Soft opt-in (Reply Yes)</option>
                 <option value="Drive them to click a link to our case study">Click to Case Study</option>
              </select>
            </div>
          </div>
          <div style={{display: 'flex', gap: '0.75rem', marginTop: '1.25rem'}}>
            <button className="btn-primary" onClick={() => handleGenerate(activeTab)} disabled={loading}>
              {loading ? 'Generating...' : `Generate ${currentTab?.label.split(' ').slice(1).join(' ')}`}
            </button>
            <button className="btn-outline" onClick={handleGenerateAll} disabled={loading}>
              🚀 Generate All Three
            </button>
          </div>
          {error && (
            <div className="alert-error" style={{marginTop: '1rem'}}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {error}
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="results-panel" style={{marginTop: '1.5rem'}}>
          <div style={{display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: '1.5rem'}}>
            {TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setOutreachState({ activeTab: tab.key })}
                style={{
                  padding: '0.75rem 1.25rem',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: activeTab === tab.key ? `2px solid ${tab.color}` : '2px solid transparent',
                  color: activeTab === tab.key ? tab.color : 'var(--text-soft)',
                  fontWeight: activeTab === tab.key ? 700 : 500,
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                {tab.label}
                {results[tab.key] && <span style={{width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block'}}></span>}
              </button>
            ))}
          </div>

          {/* Output */}
          {results[activeTab] ? (
            <div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                <h3 style={{margin: 0}}>Generated {currentTab?.label.split(' ').slice(1).join(' ')}</h3>
                <div style={{display: 'flex', gap: '0.5rem'}}>
                  {contactId && (
                      <button className="btn-primary" onClick={handleSaveToLead} disabled={savingLead} style={{fontSize: '0.8rem', padding: '4px 12px', height: 'auto'}}>
                        {savingLead ? 'Saving...' : '💾 Save to Contact'}
                      </button>
                  )}
                  <button className="btn-outline" onClick={() => copyToClipboard(results[activeTab])} style={{fontSize: '0.8rem', padding: '4px 12px', height: 'auto'}}>
                    📋 Copy
                  </button>
                  <button className="btn-outline" onClick={() => handleGenerate(activeTab)} disabled={loading} style={{fontSize: '0.8rem', padding: '4px 12px', height: 'auto'}}>
                    🔄 Regenerate
                  </button>
                </div>
              </div>
              <div style={{
                background: 'var(--bg-body)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '1.5rem',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.7,
                fontSize: '0.92rem',
                color: 'var(--text)',
                fontFamily: 'inherit'
              }}>
                {results[activeTab]}
              </div>
            </div>
          ) : (
            <div className="empty-state" style={{padding: '3rem 2rem'}}>
              <div className="empty-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </div>
              <h3>No {currentTab?.label.split(' ').slice(1).join(' ')} generated yet</h3>
              <p>Fill in the prospect details above and click Generate to create AI-powered outreach content.</p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
