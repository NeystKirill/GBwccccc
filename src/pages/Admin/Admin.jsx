import { useState } from 'react'
import { useAdminAuth } from './hooks/useAdminAuth'
import './Admin.css'

// Sections
import ContactsSection from './sections/ContactsSection'
import SessionsSection from './sections/SessionsSection'
import LeadersSection from './sections/LeadersSection'
import InitiativesSection from './sections/InitiativesSection'
import PartnersSection from './sections/PartnersSection'
import NewsSection from './sections/NewsSection'
import MediaSection from './sections/MediaSection'
import PagesSection from './sections/PagesSection'
import UploadsSection from './sections/UploadsSection'
import UsersSection from './sections/UsersSection'
import SettingsSection from './sections/SettingsSection'

const SECTIONS = [
  { key: 'contacts',    icon: '📋', label: 'Заявки' },
  { key: 'sessions',    icon: '📅', label: 'Заседания' },
  { key: 'leaders',     icon: '👥', label: 'Лидеры' },
  { key: 'initiatives', icon: '🚀', label: 'Инициативы' },
  { key: 'partners',    icon: '🤝', label: 'Партнёры' },
  { key: 'news',        icon: '📰', label: 'Новости' },
  { key: 'media',       icon: '🖼', label: 'Медиа' },
  { key: 'pages',       icon: '📄', label: 'Страницы' },
  { key: 'uploads',     icon: '📁', label: 'Файлы' },
  { key: 'users',       icon: '👥', label: 'Пользователи' },
  { key: 'settings',    icon: '⚙️', label: 'Настройки' },
]

// ─── Login Screen ─────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      await onLogin(email, password)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="adm-login-wrap">
      <div className="adm-login-card">
        <div className="adm-login-logo">GBWC</div>
        <h1 className="adm-login-title">Админ-панель</h1>
        <form onSubmit={submit}>
          <div className="adm-field">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoFocus />
          </div>
          <div className="adm-field">
            <label>Пароль</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          {error && <p className="adm-error">{error}</p>}
          <button className="adm-btn adm-btn--primary adm-btn--full" disabled={loading}>
            {loading ? 'Вход…' : 'Войти'}
          </button>
        </form>
      </div>
    </div>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────
function Dashboard({ user, logout }) {
  const [activeSection, setActiveSection] = useState('contacts')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderSection = () => {
    switch (activeSection) {
      case 'contacts':    return <ContactsSection />
      case 'sessions':    return <SessionsSection />
      case 'leaders':     return <LeadersSection />
      case 'initiatives': return <InitiativesSection />
      case 'partners':    return <PartnersSection />
      case 'news':        return <NewsSection />
      case 'media':       return <MediaSection />
      case 'pages':       return <PagesSection />
      case 'uploads':     return <UploadsSection />
      case 'users':       return <UsersSection />
      case 'settings':    return <SettingsSection />
      default:            return <ContactsSection />
    }
  }

  const currentLabel = SECTIONS.find(s => s.key === activeSection)?.label || ''

  return (
    <div className="adm-root">
      {/* Mobile menu button */}
      <button className="adm-mobile-menu" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>

      {/* Sidebar */}
      <aside className={`adm-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="adm-sidebar-logo">GBWC</div>
        <nav className="adm-nav">
          {SECTIONS.map(s => (
            <button
              key={s.key}
              className={`adm-nav-item ${activeSection === s.key ? 'active' : ''}`}
              onClick={() => { setActiveSection(s.key); setSidebarOpen(false) }}
            >
              <span>{s.icon} {s.label}</span>
            </button>
          ))}
        </nav>
        <div className="adm-sidebar-user">
          <div className="adm-sidebar-email">{user.email}</div>
          <div className="adm-sidebar-role">{user.role}</div>
          <button className="adm-btn adm-btn--ghost adm-btn--sm" onClick={logout}>Выйти</button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="adm-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Main content */}
      <main className="adm-main">
        <div className="adm-topbar">
          <h1 className="adm-page-title">{currentLabel}</h1>
        </div>
        <div className="adm-content">
          {renderSection()}
        </div>
      </main>
    </div>
  )
}

// ─── Root Admin Component ─────────────────────────────────────────────────
export default function Admin() {
  const { user, checking, login, logout } = useAdminAuth()

  if (checking) return <div className="adm-splash">GBWC</div>
  if (!user) return <LoginScreen onLogin={login} />
  return <Dashboard user={user} logout={logout} />
}
