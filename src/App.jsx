import './index.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import SearchPage from './pages/SearchPage'
import ContactsPage from './pages/ContactsPage'
import HistoryPage from './pages/HistoryPage'
import SettingsPage from './pages/SettingsPage'
import ToolsPage from './pages/ToolsPage'
import WebsiteScannerPage from './pages/WebsiteScannerPage'
import AIOutreachPage from './pages/AIOutreachPage'
import Sidebar from './components/Sidebar'

function App() {
  const { user, loading: authLoading } = useAuth()

  if (authLoading) {
    return (
      <div className="app-loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!user) {
    return <AuthPage />
  }

  return (
    <BrowserRouter>
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/scanner" element={<WebsiteScannerPage />} />
          <Route path="/tools/outreach" element={<AIOutreachPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
