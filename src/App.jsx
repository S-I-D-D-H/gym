import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import AppShell from './components/layout/AppShell';
import Toast from './components/common/Toast';

// Lazy-loaded pages for performance
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const LogPage       = lazy(() => import('./pages/LogPage'));
const ProgressPage  = lazy(() => import('./pages/ProgressPage'));
const AiCoachPage   = lazy(() => import('./pages/AiCoachPage'));
const HistoryPage   = lazy(() => import('./pages/HistoryPage'));
const SettingsPage  = lazy(() => import('./pages/SettingsPage'));

function PageContent() {
  const location = useLocation();

  return (
    <Routes location={location}>
      <Route path="/"         element={<DashboardPage />} />
      <Route path="/log"      element={<LogPage />} />
      <Route path="/progress" element={<ProgressPage />} />
      <Route path="/ai"       element={<AiCoachPage />} />
      <Route path="/history"  element={<HistoryPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <HashRouter>
        <Suspense fallback={<div style={{ color: 'var(--text3)', padding: 32 }}>Loading…</div>}>
          <AppShell>
            <PageContent />
          </AppShell>
        </Suspense>
        <Toast />
      </HashRouter>
    </Provider>
  );
}
