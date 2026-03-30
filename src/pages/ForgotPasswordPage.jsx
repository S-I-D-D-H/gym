import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import AuthShell from '../components/auth/AuthShell';
import { showToast } from '../store/uiSlice';

export default function ForgotPasswordPage() {
  const dispatch  = useDispatch();
  const [email,   setEmail]   = useState('');
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [error,   setError]   = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1100));
    setLoading(false);
    setSent(true);
    dispatch(showToast('Reset link sent! Check your inbox. 📬'));
  }

  return (
    <AuthShell>
      <div className="auth-card">
        {sent ? (
          <div className="auth-sent-state">
            <div className="auth-sent-icon">📬</div>
            <h1 className="auth-card-title">Check your inbox</h1>
            <p className="auth-card-sub">
              We sent a reset link to <strong>{email}</strong>.<br />
              (This is a local demo — no real email was sent!)
            </p>
            <Link to="/login" className="auth-btn" style={{ textDecoration: 'none', marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
              Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            <div className="auth-back-icon">🔐</div>
            <h1 className="auth-card-title">Forgot password?</h1>
            <p className="auth-card-sub">Enter your email and we'll send you a reset link.</p>

            <form onSubmit={handleSubmit} className="auth-form" noValidate>
              <div className="auth-field">
                <label htmlFor="fp-email">Email Address</label>
                <input
                  id="fp-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  autoFocus
                  autoComplete="email"
                />
              </div>

              {error && <p className="auth-error">{error}</p>}

              <button
                type="submit"
                className={`auth-btn${loading ? ' auth-btn-loading' : ''}`}
                disabled={loading}
                id="forgot-password-submit"
              >
                {loading ? (
                  <span className="auth-spinner-row">
                    <span className="auth-dot" /><span className="auth-dot" /><span className="auth-dot" />
                  </span>
                ) : 'Send Reset Link'}
              </button>
            </form>

            <p className="auth-switch">
              Remember it?{' '}
              <Link to="/login" className="auth-link">Back to Sign In</Link>
            </p>
          </>
        )}
      </div>
    </AuthShell>
  );
}
