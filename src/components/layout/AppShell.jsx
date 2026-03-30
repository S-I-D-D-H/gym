import { useState } from 'react';
import Sidebar from './Sidebar';
import MobileHeader from './MobileHeader';

export default function AppShell({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // On mobile the hamburger inside the sidebar should close the drawer;
  // on desktop it should collapse/expand the sidebar.
  const handleSidebarToggle = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen(false);
    } else {
      setCollapsed(o => !o);
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        collapsed={collapsed}
        onToggle={handleSidebarToggle}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}
      <MobileHeader onMenuClick={() => setMobileOpen(o => !o)} />
      <main className="main" id="mainScroll">
        {children}
      </main>
    </div>
  );
}
