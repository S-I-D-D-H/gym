import { useAppStats } from '../../hooks/useAppStats';

export default function MobileHeader({ onMenuClick }) {
  const { streak } = useAppStats();

  return (
    <header className="mobile-header">
      <button className="mobile-hamburger" onClick={onMenuClick} aria-label="Open menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
      <div className="logo">GR<em>IND</em></div>
      <div className="header-right">
        <div className="streak-pill">
          🔥 {streak} {streak === 1 ? 'day' : 'days'}
        </div>
      </div>
    </header>
  );
}
