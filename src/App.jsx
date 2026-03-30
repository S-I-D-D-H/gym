import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import AppShell from './components/layout/AppShell';
import Toast from './components/common/Toast';
import { isAuthenticated } from './utils/storage';

// Lazy-loaded pages for performance
const DashboardPage     = lazy(() => import('./pages/DashboardPage'));
const LogPage           = lazy(() => import('./pages/LogPage'));
const ProgressPage      = lazy(() => import('./pages/ProgressPage'));
const AiCoachPage       = lazy(() => import('./pages/AiCoachPage'));
const HistoryPage       = lazy(() => import('./pages/HistoryPage'));
const SettingsPage      = lazy(() => import('./pages/SettingsPage'));
const StorePage         = lazy(() => import('./pages/StorePage'));

// Auth pages — also lazy loaded
const LoginPage         = lazy(() => import('./pages/LoginPage'));
const CreateAccountPage = lazy(() => import('./pages/CreateAccountPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));

const Fallback = <div style={{ color: 'var(--text3)', padding: 32 }}>Loading…</div>;

function PrivateRoute({ element }) {
  return isAuthenticated() ? element : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const location = useLocation();
  const authed   = isAuthenticated();

  const isAuthPage = ['/login', '/create-account', '/forgot-password'].includes(location.pathname);

  if (isAuthPage) {
    return (
      <Routes location={location}>
        <Route path="/login"           element={<LoginPage />} />
        <Route path="/create-account"  element={<CreateAccountPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    );
  }

  return (
    <AppShell>
      <Routes location={location}>
        <Route path="/"         element={<PrivateRoute element={<DashboardPage />} />} />
        <Route path="/log"      element={<PrivateRoute element={<LogPage />} />} />
        <Route path="/progress" element={<PrivateRoute element={<ProgressPage />} />} />
        <Route path="/ai"       element={<PrivateRoute element={<AiCoachPage />} />} />
        <Route path="/history"  element={<PrivateRoute element={<HistoryPage />} />} />
        <Route path="/store"    element={<PrivateRoute element={<StorePage />} />} />
        <Route path="/settings" element={<PrivateRoute element={<SettingsPage />} />} />
        {/* Catch-all: redirect to login or dashboard */}
        <Route path="*" element={<Navigate to={authed ? '/' : '/login'} replace />} />
      </Routes>
    </AppShell>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <HashRouter>
        <Suspense fallback={Fallback}>
          <AppRoutes />
        </Suspense>
        <Toast />
      </HashRouter>
    </Provider>
  );
}
