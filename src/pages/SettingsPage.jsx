import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setLogs, clearLogs } from '../store/logsSlice';
import { showToast } from '../store/uiSlice';
import { getApiKey, setApiKey, exportData, parseImportedData, removeUser } from '../utils/storage';
import Card from '../components/common/Card';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logs = useSelector((state) => state.logs.entries);
  const [apiKey, setApiKeyState] = useState(getApiKey());

  const handleSaveKey = () => {
    const k = apiKey.trim();
    if (!k) { dispatch(showToast('Enter a valid API key')); return; }
    setApiKey(k);
    dispatch(showToast('API key saved ✅'));
  };

  const handleExport = () => {
    exportData(logs);
    dispatch(showToast('Data exported 📤'));
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const importedLogs = parseImportedData(ev.target.result);
        dispatch(setLogs(importedLogs));
        dispatch(showToast('Data imported ✅'));
      } catch {
        dispatch(showToast('Could not read file'));
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleClear = () => {
    if (!confirm('Delete ALL your logged data? This cannot be undone.')) return;
    dispatch(clearLogs());
    dispatch(showToast('All data cleared'));
  };

  /* Sign Out — ends session, keeps workout data */
  const handleSignOut = () => {
    removeUser();
    dispatch(showToast('Signed out. See you next time! 👋'));
    navigate('/login');
  };

  /* Log Out — clears session AND all workout data */
  const handleLogOut = () => {
    if (!confirm('Log out and clear ALL data? This cannot be undone.')) return;
    dispatch(clearLogs());
    removeUser();
    navigate('/login');
  };

  return (
    <div className="page active" id="page-settings">
      <div className="desk-page-header">
        <div className="section-title">SETTINGS</div>
        <div className="section-sub">Configure your app</div>
      </div>

      <Card>
        <div className="card-label">Anthropic API Key</div>
        <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 10 }}>
          Required for AI coaching features. Get a free key at{' '}
          <span style={{ color: 'var(--accent)' }}>console.anthropic.com</span>
        </div>
        <input
          className="key-input"
          type="password"
          placeholder="sk-ant-..."
          value={apiKey}
          onChange={(e) => setApiKeyState(e.target.value)}
        />
        <button className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={handleSaveKey}>
          Save Key
        </button>
      </Card>

      <Card>
        <div className="card-label">Profile</div>
        <div className="field-row">
          <div className="field">
            <label>Starting Weight (kg)</label>
            <input type="number" placeholder="e.g. 75" step="0.1" />
          </div>
          <div className="field">
            <label>Starting Push-ups</label>
            <input type="number" placeholder="5" defaultValue="5" />
          </div>
        </div>
        <button className="btn btn-primary btn-sm" style={{ marginTop: 4 }}
          onClick={() => dispatch(showToast('Profile saved ✅'))}>
          Save Profile
        </button>
      </Card>

      <Card>
        <div className="card-label">Data Management</div>
        <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 12 }}>
          All data is stored locally in your browser. Export to back up your progress.
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-ghost btn-sm" onClick={handleExport}>📤 Export JSON</button>
          <button className="btn btn-ghost btn-sm" onClick={() => document.getElementById('importFile').click()}>
            📥 Import JSON
          </button>
          <button className="btn btn-danger btn-sm" onClick={handleClear}>🗑 Clear All Data</button>
          <input type="file" id="importFile" accept=".json" style={{ display: 'none' }} onChange={handleImport} />
        </div>
      </Card>

      <Card>
        <div className="card-label">Account</div>
        <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 14 }}>
          <b style={{ color: 'var(--text)' }}>Sign Out</b> keeps your data intact.{' '}
          <b style={{ color: 'var(--red)' }}>Log Out</b> clears all workout data permanently.
        </div>
        <div className="signout-card">
          <button className="btn-signout" onClick={handleSignOut}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Sign Out
          </button>
          <button className="btn-signout danger" onClick={handleLogOut}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
            Log Out &amp; Clear Data
          </button>
        </div>
      </Card>

      <Card>
        <div className="card-label">About</div>
        <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.8 }}>
          <b style={{ color: 'var(--text)' }}>GRIND</b> — AI Fitness Coach<br />
          Built for your March → May transformation<br />
          Powered by Claude (Anthropic)<br />
          <span style={{ color: 'var(--text3)' }}>All data stays on your device.</span>
        </div>
      </Card>
    </div>
  );
}
