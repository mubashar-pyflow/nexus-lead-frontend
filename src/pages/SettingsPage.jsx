import { useAuth } from '../context/AuthContext'
import { useSavedContacts } from '../hooks/useLeads'
import { useSearchHistory, useClearSearchHistory } from '../hooks/useHistory'

export default function SettingsPage() {
  const { user, signOut } = useAuth()
  const { data: savedContacts = [] } = useSavedContacts()
  const { data: searchHistory = [] } = useSearchHistory()
  const { mutate: clearSearchHistory } = useClearSearchHistory()

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <h1>Settings</h1>
          <p>Manage your account and preferences</p>
        </div>
      </header>

      <main className="page-content">
        {/* Account Section */}
        <div className="settings-section">
          <h3 className="settings-heading">Account</h3>
          <div className="settings-card">
            <div className="settings-row">
              <div>
                <p className="settings-label">Email</p>
                <p className="settings-value">{user?.email || 'Not logged in'}</p>
              </div>
            </div>
            <div className="settings-divider"></div>
            <div className="settings-row">
              <div>
                <p className="settings-label">Account ID</p>
                <p className="settings-value" style={{fontFamily: 'monospace', fontSize: '0.78rem'}}>{user?.id || '—'}</p>
              </div>
            </div>
            <div className="settings-divider"></div>
            <div className="settings-row">
              <div>
                <p className="settings-label">Session</p>
                <p className="settings-value">Active</p>
              </div>
              <button className="btn-outline" onClick={signOut} style={{color: 'var(--danger)', borderColor: 'var(--danger)'}}>
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Data Section */}
        <div className="settings-section">
          <h3 className="settings-heading">Data & Storage</h3>
          <div className="settings-card">
            <div className="settings-row">
              <div>
                <p className="settings-label">Saved Contacts</p>
                <p className="settings-value">{savedContacts.length} stored securely in the cloud</p>
              </div>
            </div>
            <div className="settings-divider"></div>
            <div className="settings-row">
              <div>
                <p className="settings-label">Search History</p>
                <p className="settings-value">{searchHistory.length} records</p>
              </div>
              {searchHistory.length > 0 && (
                <button className="btn-outline" onClick={clearSearchHistory}>Clear History</button>
              )}
            </div>
            <div className="settings-divider"></div>
            <div className="settings-row">
              <div>
                <p className="settings-label">Storage</p>
                <p className="settings-value">Data stored securely in Supabase via Express API</p>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="settings-section">
          <h3 className="settings-heading">About</h3>
          <div className="settings-card">
            <div className="settings-row">
              <div>
                <p className="settings-label">Application</p>
                <p className="settings-value">Nexus Leads v1.0</p>
              </div>
            </div>
            <div className="settings-divider"></div>
            <div className="settings-row">
              <div>
                <p className="settings-label">Stack</p>
                <p className="settings-value">React + Vite · Node.js + Puppeteer · Supabase Auth</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
