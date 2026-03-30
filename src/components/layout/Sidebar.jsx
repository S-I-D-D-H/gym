import { useNavigate, useLocation } from 'react-router-dom';
import { useAppStats } from '../../hooks/useAppStats';
import { getUser } from '../../utils/storage';

const NAV_ITEMS = [
  {
    path: '/',
    id: 'dashboard',
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
      </svg>
    ),
  },
  {
    path: '/log',
    id: 'log',
    label: 'Log Workout',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
      </svg>
    ),
  },
  {
    path: '/progress',
    id: 'progress',
    label: 'Progress',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
  {
    path: '/ai',
    id: 'ai',
    label: 'AI Coach',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  },
  {
    path: '/history',
    id: 'history',
    label: 'History',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
  },
  {
    path: '/store',
    id: 'store',
    label: 'Store',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
];

const SETTINGS_NAV = {
  path: '/settings',
  id: 'settings',
  label: 'Settings',
  icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
};

const HamburgerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { streak, bestPU, bestPull, latestWt } = useAppStats();
  const user = getUser();
  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'G';

  const isActive = (path) => location.pathname === path;

  const handleNav = (path) => {
    navigate(path);
    onMobileClose();
  };

  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}${mobileOpen ? ' mobile-open' : ''}`}>

      {/* ── Logo + Hamburger ── */}
      <div className="sidebar-logo">
        {!collapsed && (
          <div className="sidebar-logo-brand">
            <div className="logo">GR<em>IND</em></div>
            <div className="tagline">Your AI Fitness Coach</div>
          </div>
        )}
        <button className="sidebar-hamburger" onClick={onToggle} aria-label="Toggle sidebar">
          <HamburgerIcon />
        </button>
      </div>

      {/* ── Profile ── */}
      <div className="sidebar-profile" onClick={() => handleNav('/settings')} title="Go to Settings">
        <div className="sidebar-avatar">{initials}</div>
        {!collapsed && (
          <div className="sidebar-profile-info">
            <div className="sidebar-profile-name">{user?.name || 'Athlete'}</div>
            {user?.goal && <div className="sidebar-profile-goal">{user.goal}</div>}
          </div>
        )}
      </div>

      {/* ── Streak ── */}
      {!collapsed && (
        <div className="sidebar-streak">
          <div className="s-label">Current Streak</div>
          <div className="s-val">{streak}</div>
          <div className="s-sub">{streak === 1 ? 'day' : 'days'} in a row 🔥</div>
        </div>
      )}
      {collapsed && (
        <div className="sidebar-streak-collapsed" title={`${streak} day streak`}>
          <span>🔥</span>
          <span className="streak-collapsed-val">{streak}</span>
        </div>
      )}

      {/* ── Nav ── */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`snav-item${isActive(item.path) ? ' active' : ''}`}
            onClick={() => handleNav(item.path)}
            title={item.label}
          >
            {item.icon}
            {!collapsed && <span className="snav-label">{item.label}</span>}
          </button>
        ))}

        <div className="snav-divider" />

        <button
          className={`snav-item${isActive(SETTINGS_NAV.path) ? ' active' : ''}`}
          onClick={() => handleNav(SETTINGS_NAV.path)}
          title={SETTINGS_NAV.label}
        >
          {SETTINGS_NAV.icon}
          {!collapsed && <span className="snav-label">{SETTINGS_NAV.label}</span>}
        </button>
      </nav>

      {/* ── Mini stats ── */}
      {!collapsed && (
        <div className="sidebar-mini-stats">
          <div className="mini-stat-row">
            <span className="mini-stat-label">Best Push-ups</span>
            <span className="mini-stat-val c-accent">{bestPU}</span>
          </div>
          <div className="mini-stat-row">
            <span className="mini-stat-label">Best Pull-ups</span>
            <span className="mini-stat-val c-teal">{bestPull}</span>
          </div>
          <div className="mini-stat-row">
            <span className="mini-stat-label">Weight</span>
            <span className="mini-stat-val c-orange">{latestWt ? `${latestWt} kg` : '–'}</span>
          </div>
        </div>
      )}
    </aside>
  );
}
