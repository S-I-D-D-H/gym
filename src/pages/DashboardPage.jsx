import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Card from '../components/common/Card';
import StatBox from '../components/common/StatBox';
import ProgressBar from '../components/common/ProgressBar';
import { useAppStats } from '../hooks/useAppStats';
import { calcStreak, todayString } from '../utils/stats';

function StreakCalendar({ logs }) {
  const dates = new Set(logs.map((l) => l.date));
  const today = todayString();
  const days = [];
  for (let i = 20; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().split('T')[0];
    days.push({ ds, cls: ds === today ? 'today' : dates.has(ds) ? 'done' : '' });
  }

  return (
    <>
      <div className="sday-labels">
        {['S','M','T','W','T','F','S'].map((d, i) => (
          <span key={i} className="sday-label">{d}</span>
        ))}
      </div>
      <div className="streak-grid">
        {days.map(({ ds, cls }) => (
          <div key={ds} className={`scell${cls ? ' ' + cls : ''}`} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 14, marginTop: 8, alignItems: 'center' }}>
        {[
          { bg: 'var(--accent)', label: 'Logged' },
          { bg: 'var(--teal)', label: 'Today' },
          { bg: 'var(--bg4)', label: 'Missed' },
        ].map(({ bg, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 9, height: 9, borderRadius: 2, background: bg }} />
            <span style={{ fontSize: 11, color: 'var(--text2)' }}>{label}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const logs = useSelector((state) => state.logs.entries);
  const { bestPU, bestPull, bestCardio, bestPlank, latestWt, firstWt, streak, phase, totalDays } = useAppStats();

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  // Weight delta
  let wtDelta = null;
  let wtDeltaType = 'neutral';
  if (latestWt && firstWt && latestWt !== firstWt) {
    const diff = +(latestWt - firstWt).toFixed(1);
    wtDelta = (diff > 0 ? '+' : '') + diff + ' kg from start';
    wtDeltaType = diff < 0 ? 'up' : 'down';
  }

  // Last AI analysis
  const lastLog = logs[0];
  let aiPreview = null;
  let aiScore = null;
  if (lastLog?.aiAnalysis) {
    aiPreview = lastLog.aiAnalysis.slice(0, 350);
    const scoreMatch = lastLog.aiAnalysis.match(/(\d+)[\s\/]*10/);
    if (scoreMatch) aiScore = scoreMatch[1] + '/10';
  }

  return (
    <div className="page active" id="page-dashboard">
      <div className="desk-page-header">
        <div className="section-title">DASHBOARD</div>
        <div className="section-sub">{today}</div>
      </div>

      {/* Phase Banner */}
      <div className="phase-banner">
        <div className="phase-text">
          <div className="pl">Current Phase</div>
          <div className="pn">{phase.name}</div>
          <div className="pw">{phase.weeks}</div>
        </div>
        <div className="phase-icon">{phase.icon}</div>
      </div>

      {/* Stat Grid */}
      <div id="dashStatRow" className="stat-grid">
        <StatBox value={bestPU} label="Best push-ups" colorClass="ca"
          delta="Goal: 30" deltaType="neutral" />
        <StatBox value={bestPull} label="Best pull-ups" colorClass="ct"
          delta="Goal: 5" deltaType="neutral" />
        <StatBox value={latestWt || '–'} unit={latestWt ? 'kg' : ''} label="Weight" colorClass="co"
          delta={wtDelta} deltaType={wtDeltaType} />
        <StatBox value={totalDays} label="Days logged" colorClass="cb"
          delta="Keep going!" deltaType="up" />
      </div>

      {/* Mid Row: Progress bars + Streak calendar */}
      <div id="dashMidRow">
        <Card>
          <div className="card-label">Progress to Goals</div>
          <ProgressBar name="Push-ups"  current={bestPU}    goal={30} fillClass="pf-a" />
          <ProgressBar name="Pull-ups"  current={bestPull}  goal={5}  fillClass="pf-t" />
          <ProgressBar name="Cardio"    current={bestCardio} goal={30} unit=" min" fillClass="pf-o" />
          <ProgressBar name="Plank"     current={bestPlank} goal={90} unit="s / 90s" fillClass="pf-b" />
        </Card>

        <Card>
          <div className="card-label">21-Day Activity</div>
          <StreakCalendar logs={logs} />
        </Card>
      </div>

      {/* Bottom Row: Mission + Last AI */}
      <div id="dashBottomRow">
        <Card accent>
          <div className="card-label">Today's Mission</div>
          <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 12 }}>
            Log your workout to unlock today's AI coaching analysis and next-day game plan.
          </div>
          <button className="btn btn-primary btn-sm" style={{ width: '100%' }}
            onClick={() => navigate('/log')}>
            + Log Today's Workout
          </button>
        </Card>

        {aiPreview && (
          <Card>
            <div className="card-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Latest AI Analysis</span>
              {aiScore && <span className="tag ta">{aiScore}</span>}
            </div>
            <div
              style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}
              dangerouslySetInnerHTML={{
                __html: aiPreview.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>') +
                  (lastLog.aiAnalysis.length > 350 ? '…' : ''),
              }}
            />
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 10, width: '100%' }}
              onClick={() => navigate('/ai')}>
              Open full coach chat →
            </button>
          </Card>
        )}
      </div>
    </div>
  );
}
