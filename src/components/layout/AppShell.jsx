import Sidebar from './Sidebar';
import MobileHeader from './MobileHeader';
import BottomNav from './BottomNav';

export default function AppShell({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <MobileHeader />
      <main className="main" id="mainScroll">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
