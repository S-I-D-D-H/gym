import { useAppStats } from '../../hooks/useAppStats';

export default function MobileHeader() {
  const { streak } = useAppStats();

  return (
    <header className="mobile-header">
      <div className="logo">GR<em>IND</em></div>
      <div className="header-right">
        <div className="streak-pill">
          🔥 {streak} {streak === 1 ? 'day' : 'days'}
        </div>
      </div>
    </header>
  );
}
