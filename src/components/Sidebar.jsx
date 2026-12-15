import {
  Activity,
  AlertTriangle,
  BarChart3,
  CircleDollarSign,
  Database,
  Layers3,
  Package,
  Sparkles,
} from 'lucide-react'

const navigation = [
  { id: 'overview', label: 'Overview', icon: Layers3 },
  { id: 'forecast', label: 'Forecasting', icon: BarChart3 },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'risk', label: 'Risk analysis', icon: AlertTriangle },
  { id: 'impact', label: 'Business impact', icon: CircleDollarSign },
  { id: 'data', label: 'My sales data', icon: Database },
]

export default function Sidebar({ page, onNavigate, open, onClose, user, salesProfile }) {
  const initials = user?.name
    ?.split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
  return (
    <>
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#overview" onClick={(event) => { event.preventDefault(); onNavigate('overview') }}>
          <span className="brand-mark"><Activity size={21} strokeWidth={2.5} /></span>
          <span>Fore<span className="brand-accent">cast</span><small>DEMAND STUDIO</small></span>
        </a>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              className={`nav-link ${page === id ? 'active' : ''}`}
              key={id}
              onClick={() => onNavigate(id)}
              aria-current={page === id ? 'page' : undefined}
            >
              <Icon size={17} /> {label}
            </button>
          ))}
        </nav>
        <div className="side-label data-label">DATA</div>
        <div className="data-source">
          <span className="source-icon"><Package size={17} /></span>
          <span>
            <strong>{salesProfile?.active_dataset === 'personal' ? 'Your sales data' : 'Sample sales data'}</strong>
            <small>{salesProfile?.active_dataset === 'personal' ? `${salesProfile.upload_row_count.toLocaleString()} daily records` : 'Switch or upload data'}</small>
          </span>
          <span className="online-dot" />
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <span className="promo-icon"><Sparkles size={16} /></span>
            <strong>Forecast with confidence.</strong>
            <p>Explore demand patterns and plan ahead with data-backed predictions.</p>
            <button onClick={() => onNavigate('forecast')}>View forecast <span>↗</span></button>
          </div>
          <div className="profile">
            <div className="avatar">{initials || 'U'}</div>
            <span><strong>{user?.name || 'Your account'}</strong><small>{user?.email}</small></span>
          </div>
        </div>
      </aside>
      {open && <button className="nav-backdrop" onClick={onClose} aria-label="Close navigation" />}
    </>
  )
}
