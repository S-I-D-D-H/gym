import { useState } from 'react';
import { useSelector } from 'react-redux';
import { formatDate } from '../utils/stats';

function HistoryItem({ log, index }) {
  const [expanded, setExpanded] = useState(false);

  const energyTag = log.energy >= 8
    ? <span className="tag tg">High energy</span>
    : log.energy <= 4
    ? <span className="tag tr">Low energy</span>
    : null;

  const cheatTag = log.cheat === 'Clean'
    ? <span className="tag tg">Clean diet</span>
    : log.cheat === 'Bad day'
    ? <span className="tag tr">Bad diet</span>
    : log.cheat
    ? <span className="tag to">Light cheat</span>
    : null;

  return (
    <div
      className={`history-item${expanded ? ' expanded' : ''}`}
      onClick={() => setExpanded((v) => !v)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <div>
          <div className="history-date">{formatDate(log.date)}</div>
          <div className="history-meta">
            {log.muscles.join(', ') || 'No muscles logged'} · Energy {log.energy}/10 · {log.sleep}h sleep
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, justifyContent: 'flex-end' }}>
          {log.pushups > 0 && <span className="tag ta">{log.pushups} push</span>}
          {log.pullups > 0 && <span className="tag tg">{log.pullups} pull</span>}
          {energyTag}
          {cheatTag}
        </div>
      </div>

      <div className="history-chips">
        {log.cardio > 0 && <span className="history-chip">🏃 {log.cardio}min {log.cardioType || ''}</span>}
        {log.weight    && <span className="history-chip">⚖️ {log.weight}kg</span>}
        {log.plank > 0 && <span className="history-chip">🧱 Plank {log.plank}s</span>}
        {log.water     && <span className="history-chip">💧 {log.water}L water</span>}
      </div>

      <div className={`history-detail${expanded ? ' open' : ''}`}>
        {log.diet && (
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: 'var(--text)', fontWeight: 600 }}>Diet:</span><br />{log.diet}
          </div>
        )}
        {log.notes && (
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: 'var(--text)', fontWeight: 600 }}>Notes:</span><br />{log.notes}
          </div>
        )}
        {log.aiAnalysis ? (
          <div>
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>AI Analysis:</span><br />
            <span
              dangerouslySetInnerHTML={{
                __html: log.aiAnalysis.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'),
              }}
            />
          </div>
        ) : (
          <span style={{ color: 'var(--text3)' }}>No AI analysis for this entry.</span>
        )}
      </div>
    </div>
  );
}

export default function HistoryPage() {
  const logs = useSelector((state) => state.logs.entries);

  return (
    <div className="page active" id="page-history">
      <div className="desk-page-header">
        <div className="section-title">HISTORY</div>
        <div className="section-sub">{logs.length} sessions logged</div>
      </div>

      {logs.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">📋</div>
          <div className="empty-text">
            No sessions logged yet.<br />Hit the Log tab to start your journey.
          </div>
        </div>
      ) : (
        logs.map((log, i) => <HistoryItem key={log.date + i} log={log} index={i} />)
      )}
    </div>
  );
}
