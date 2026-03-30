import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import AuthShell from '../components/auth/AuthShell';
import { setUser } from '../utils/storage';
import { showToast } from '../store/uiSlice';

const GOALS = [
  { id: 'muscle',    label: '💪 Build Muscle' },
  { id: 'fat',       label: '🔥 Lose Fat' },
  { id: 'endurance', label: '🏃 Endurance' },
  { id: 'active',    label: '⚡ Stay Active' },
];

export default function CreateAccountPage() {
  const navigate  = useNavigate();
  const dispatch  = useDispatch();

  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [goal,     setGoal]     = useState('');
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

    if (!name.trim() || !email.trim() || !password || !confirm) {
      setError('Please fill in all fields.');
      triggerShake(); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      triggerShake(); return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      triggerShake(); return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      triggerShake(); return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));

    setUser({
      name:    name.trim(),
      email:   email.trim().toLowerCase(),
      password,
      goal:    goal || 'active',
      joinedAt: new Date().toISOString(),
    });

    dispatch(showToast(`Account created! Let's grind, ${name.trim()}! 🚀`));
    navigate('/');
  }

  return (
    <AuthShell>
      <div className={`auth-card${shake ? ' auth-shake' : ''}`}>
        <h1 className="auth-card-title">Create account</h1>
        <p className="auth-card-sub">One step closer to the best version of you.</p>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="auth-field">
            <label htmlFor="ca-name">Full Name</label>
            <input id="ca-name" type="text" placeholder="Alex Johnson" value={name} onChange={e => setName(e.target.value)} autoFocus />
          </div>

          <div className="auth-field">
            <label htmlFor="ca-email">Email</label>
            <input id="ca-email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
          </div>

          <div className="auth-field-row">
            <div className="auth-field">
              <label htmlFor="ca-password">Password</label>
              <input id="ca-password" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" />
            </div>
            <div className="auth-field">
              <label htmlFor="ca-confirm">Confirm</label>
              <input id="ca-confirm" type="password" placeholder="••••••••" value={confirm} onChange={e => setConfirm(e.target.value)} autoComplete="new-password" />
            </div>
          </div>

          {/* Fitness goal chips */}
          <div className="auth-field">
            <label>Your Goal <span className="auth-optional">(optional)</span></label>
            <div className="auth-chips">
              {GOALS.map(g => (
                <button
                  key={g.id}
                  type="button"
                  className={`auth-chip${goal === g.id ? ' selected' : ''}`}
                  onClick={() => setGoal(g.id === goal ? '' : g.id)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className={`auth-btn${loading ? ' auth-btn-loading' : ''}`} disabled={loading} id="create-account-submit">
            {loading ? (
              <span className="auth-spinner-row">
                <span className="auth-dot" /><span className="auth-dot" /><span className="auth-dot" />
              </span>
            ) : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">
          Already a grinder?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </AuthShell>
  );
}
