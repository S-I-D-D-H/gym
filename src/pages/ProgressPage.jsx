import { useState } from 'react';
import { useSelector } from 'react-redux';
import Card from '../components/common/Card';
import StatBox from '../components/common/StatBox';
import MainChart from '../components/charts/MainChart';
import WeekChart from '../components/charts/WeekChart';
import { useAppStats } from '../hooks/useAppStats';

const CHART_TABS = [
  { key: 'pushups', label: 'Push-ups', title: 'Push-up Progress' },
  { key: 'pullups', label: 'Pull-ups', title: 'Pull-up Progress' },
  { key: 'weight',  label: 'Weight',   title: 'Weight Tracking' },
  { key: 'cardio',  label: 'Cardio',   title: 'Cardio Duration (min)' },
  { key: 'energy',  label: 'Energy',   title: 'Daily Energy Level' },
];

export default function ProgressPage() {
  const logs = useSelector((state) => state.logs.entries);
  const { bestPU, bestPull, bestCardio, bestPlank, firstWt, totalDays } = useAppStats();
  const [activeChart, setActiveChart] = useState('pushups');

  const activeTitle = CHART_TABS.find((t) => t.key === activeChart)?.title || '';

  // Last 7 days summary
  const last7 = logs.slice(0, 7);
  const avgEnergy = last7.length
    ? (last7.reduce((a, l) => a + (l.energy || 0), 0) / last7.length).toFixed(1)
    : null;
  const avgSleep = last7.length
    ? (last7.reduce((a, l) => a + (l.sleep || 0), 0) / last7.length).toFixed(1)
    : null;
  const totalCardio = last7.reduce((a, l) => a + (l.cardio || 0), 0);

  return (
    <div className="page active" id="page-progress">
      <div className="desk-page-header">
        <div className="section-title">PROGRESS</div>
        <div className="section-sub">Every rep, every kilo, tracked</div>
      </div>

      <div className="prog-layout">
        {/* Main charts */}
        <div>
          <Card>
            <div className="chart-tabs">
              {CHART_TABS.map((tab) => (
                <div
                  key={tab.key}
                  className={`chart-tab${activeChart === tab.key ? ' active' : ''}`}
                  onClick={() => setActiveChart(tab.key)}
                >
                  {tab.label}
                </div>
              ))}
            </div>
            <div className="card-label">{activeTitle}</div>
            {logs.length > 0
              ? <MainChart logs={logs} chartType={activeChart} />
              : <div className="empty"><div className="empty-icon">📊</div><div className="empty-text">Log workouts to see charts.</div></div>
            }
          </Card>

          <Card>
            <div className="card-label">Weekly Averages</div>
            {logs.length >= 3
              ? <WeekChart logs={logs} />
              : <div style={{ fontSize: 13, color: 'var(--text3)' }}>Log at least 3 sessions to see weekly averages.</div>
            }
          </Card>
        </div>

        {/* Right stats column */}
        <div>
          <div className="stat-grid" style={{ marginBottom: 12 }}>
            <StatBox value={bestPU}    label="Best push-ups"  colorClass="ca" />
            <StatBox value={bestPull}  label="Best pull-ups"  colorClass="ct" />
            <StatBox value={firstWt || '–'} label="Start weight" colorClass="co" />
            <StatBox value={totalDays} label="Days logged"    colorClass="cb" />
          </div>

          <Card>
            <div className="card-label">Personal Bests 🏆</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 2.1 }}>
              {[
                bestPU   && <div key="pu">🏆 Push-ups: <b style={{ color: 'var(--accent)' }}>{bestPU} reps</b></div>,
                bestPull && <div key="pull">🏆 Pull-ups: <b style={{ color: 'var(--teal)' }}>{bestPull} reps</b></div>,
                bestPlank && <div key="plank">🏆 Plank: <b style={{ color: 'var(--blue)' }}>{bestPlank}s</b></div>,
                bestCardio && <div key="cardio">🏆 Cardio: <b style={{ color: 'var(--orange)' }}>{bestCardio} min</b></div>,
              ].filter(Boolean).length > 0
                ? [
                    bestPU   && <div key="pu">🏆 Push-ups: <b style={{ color: 'var(--accent)' }}>{bestPU} reps</b></div>,
                    bestPull && <div key="pull">🏆 Pull-ups: <b style={{ color: 'var(--teal)' }}>{bestPull} reps</b></div>,
                    bestPlank && <div key="plank">🏆 Plank: <b style={{ color: 'var(--blue)' }}>{bestPlank}s</b></div>,
                    bestCardio && <div key="cardio">🏆 Cardio: <b style={{ color: 'var(--orange)' }}>{bestCardio} min</b></div>,
                  ].filter(Boolean)
                : 'Start logging to track PRs!'}
            </div>
          </Card>

          <Card>
            <div className="card-label">Last 7 Days</div>
            {avgEnergy ? (
              <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 2 }}>
                Avg energy: <b style={{ color: 'var(--accent)' }}>{avgEnergy}/10</b><br />
                Avg sleep: <b style={{ color: 'var(--teal)' }}>{avgSleep} hrs</b><br />
                Total cardio: <b style={{ color: 'var(--orange)' }}>{totalCardio} min</b><br />
                Sessions: <b style={{ color: 'var(--blue)' }}>{last7.length}</b>
              </div>
            ) : (
              <div style={{ fontSize: 13, color: 'var(--text3)' }}>No data yet.</div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
