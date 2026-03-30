import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import AuthShell from '../components/auth/AuthShell';
import { getUser, isAuthenticated } from '../utils/storage';
import { showToast } from '../store/uiSlice';

export default function LoginPage() {
  const navigate  = useNavigate();
  const dispatch  = useDispatch();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [shake,    setShake]    = useState(false);

  function triggerShake() {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      triggerShake();
      return;
    }

    setLoading(true);
    /* Simulate async — feels real */
    await new Promise(r => setTimeout(r, 900));

    const user = getUser();
    if (!user) {
      setError('No account found. Create one first!');
      triggerShake();
      setLoading(false);
      return;
    }
    if (user.email !== email.trim().toLowerCase()) {
      setError('Email not found.');
      triggerShake();
      setLoading(false);
      return;
    }
    if (user.password !== password) {
      setError('Incorrect password.');
      triggerShake();
      setLoading(false);
      return;
    }

    dispatch(showToast(`Welcome back, ${user.name}! 💪`));
    navigate('/');
  }

  return (
    <AuthShell>
      <div className={`auth-card${shake ? ' auth-shake' : ''}`}>
        <h1 className="auth-card-title">Welcome back</h1>
        <p className="auth-card-sub">Sign in and keep grinding.</p>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
              autoFocus
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <div className="auth-forgot-row">
            <Link to="/forgot-password" className="auth-link auth-link-sm">Forgot password?</Link>
          </div>

          <button type="submit" className={`auth-btn${loading ? ' auth-btn-loading' : ''}`} disabled={loading} id="login-submit">
            {loading ? (
              <span className="auth-spinner-row">
                <span className="auth-dot" /><span className="auth-dot" /><span className="auth-dot" />
              </span>
            ) : 'Sign In'}
          </button>
        </form>

        <p className="auth-switch">
          New here?{' '}
          <Link to="/create-account" className="auth-link">Create an account</Link>
        </p>
      </div>
    </AuthShell>
  );
}
