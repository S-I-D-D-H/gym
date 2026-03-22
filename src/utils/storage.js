const LOGS_KEY = 'grind_logs';
const API_KEY = 'grind_apikey';

export function loadLogs() {
  try {
    return JSON.parse(localStorage.getItem(LOGS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveLogs(logs) {
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
}

export function getApiKey() {
  return localStorage.getItem(API_KEY) || '';
}

export function setApiKey(key) {
  localStorage.setItem(API_KEY, key);
}

export function exportData(logs) {
  const blob = new Blob(
    [JSON.stringify({ logs, exportedAt: new Date().toISOString() }, null, 2)],
    { type: 'application/json' }
  );
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `grind-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
}

export function parseImportedData(jsonString) {
  const d = JSON.parse(jsonString);
  if (d.logs && Array.isArray(d.logs)) return d.logs;
  throw new Error('Invalid file format');
}
