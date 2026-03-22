import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addOrUpdateLog, updateLogAiAnalysis } from '../store/logsSlice';
import { showToast } from '../store/uiSlice';
import { callClaude, buildSystemPrompt } from '../services/claudeService';
import { getApiKey } from '../utils/storage';
import Card from '../components/common/Card';

const MUSCLE_GROUPS = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core / Abs', 'Full Body', 'Rest Day'];
const CARDIO_TYPES = ['', 'Treadmill Walk', 'Jog / Run', 'Intervals', 'Cycling', 'Skipping', 'Stairmaster'];

export default function LogPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logs = useSelector((state) => state.logs.entries);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  const [selectedMuscles, setSelectedMuscles] = useState([]);
  const [cheatStatus, setCheatStatus] = useState('');
  const [fields, setFields] = useState({
    pushups: '', pullups: '', plank: '', weight: '',
    cardio: '', cardioType: '',
    energy: 5, sleep: 7, water: 2,
    diet: '', notes: '',
  });

  const toggleMuscle = (m) => {
    setSelectedMuscles((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );
  };

  const setField = (key, val) => setFields((f) => ({ ...f, [key]: val }));

  const buildEntry = () => ({
    date: new Date().toISOString().split('T')[0],
    timestamp: Date.now(),
    muscles: selectedMuscles,
    pushups: parseInt(fields.pushups) || 0,
    pullups: parseInt(fields.pullups) || 0,
    plank: parseInt(fields.plank) || 0,
    weight: parseFloat(fields.weight) || null,
    cardio: parseInt(fields.cardio) || 0,
    cardioType: fields.cardioType,
    energy: fields.energy,
    sleep: fields.sleep,
    water: fields.water,
    diet: fields.diet.trim(),
    cheat: cheatStatus,
    notes: fields.notes.trim(),
    aiAnalysis: '',
  });

  const handleSave = async (withAI) => {
    const entry = buildEntry();
    dispatch(addOrUpdateLog(entry));
    dispatch(showToast('Workout logged ✅'));

    if (withAI && getApiKey()) {
      navigate('/ai');
      // Trigger AI analysis (fire and update)
      try {
        const systemPrompt = buildSystemPrompt([entry, ...logs]);
        const prompt = `Analyze today's training log:
Date: ${entry.date} | Muscles: ${entry.muscles.join(', ') || 'not specified'}
Push-ups: ${entry.pushups} | Pull-ups: ${entry.pullups} | Plank: ${entry.plank}s
Weight: ${entry.weight || 'not measured'}kg | Cardio: ${entry.cardio}min (${entry.cardioType || 'none'})
Energy: ${entry.energy}/10 | Sleep: ${entry.sleep}h | Water: ${entry.water}L
Diet: ${entry.diet || 'not provided'} | Diet discipline: ${entry.cheat || 'not specified'}
Notes: ${entry.notes || 'none'}

Give me: 1) Score X/10 with one-line verdict, 2) What I did well, 3) What to fix NOW, 4) Tomorrow's exact workout plan, 5) One motivational line. Be honest and strict.`;

        const analysis = await callClaude(prompt, systemPrompt);
        dispatch(updateLogAiAnalysis({ date: entry.date, analysis }));
      } catch (e) {
        // AI errors handled in AiCoachPage
      }
    } else {
      navigate('/');
    }
  };

  return (
    <div className="page active" id="page-log">
      <div className="desk-page-header">
        <div className="section-title">LOG DAY</div>
        <div className="section-sub">{today}</div>
      </div>

      <div className="log-grid">
        {/* LEFT COLUMN */}
        <div>
          <Card>
            <div className="card-label">Muscle Groups Trained</div>
            <div className="chip-group">
              {MUSCLE_GROUPS.map((m) => (
                <div
                  key={m}
                  className={`chip${selectedMuscles.includes(m) ? ' selected' : ''}`}
                  onClick={() => toggleMuscle(m)}
                >
                  {m}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="card-label">Strength Benchmarks</div>
            <div className="field-row">
              <div className="field">
                <label>Push-ups</label>
                <input type="number" placeholder="e.g. 8" min="0"
                  value={fields.pushups} onChange={(e) => setField('pushups', e.target.value)} />
              </div>
              <div className="field">
                <label>Pull-ups</label>
                <input type="number" placeholder="e.g. 0" min="0"
                  value={fields.pullups} onChange={(e) => setField('pullups', e.target.value)} />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Plank (sec)</label>
                <input type="number" placeholder="e.g. 30" min="0"
                  value={fields.plank} onChange={(e) => setField('plank', e.target.value)} />
              </div>
              <div className="field">
                <label>Weight (kg)</label>
                <input type="number" placeholder="e.g. 72" step="0.1"
                  value={fields.weight} onChange={(e) => setField('weight', e.target.value)} />
              </div>
            </div>
          </Card>

          <Card>
            <div className="card-label">Cardio Session</div>
            <div className="field-row">
              <div className="field">
                <label>Duration (min)</label>
                <input type="number" placeholder="e.g. 15" min="0"
                  value={fields.cardio} onChange={(e) => setField('cardio', e.target.value)} />
              </div>
              <div className="field">
                <label>Type</label>
                <select value={fields.cardioType} onChange={(e) => setField('cardioType', e.target.value)}>
                  {CARDIO_TYPES.map((t) => (
                    <option key={t} value={t}>{t || 'None today'}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>
        </div>

        {/* RIGHT COLUMN */}
        <div>
          <Card>
            <div className="card-label">Daily Vitals</div>
            <div className="field" style={{ marginBottom: 14 }}>
              <div className="slider-header">
                <label>Energy Level</label>
                <span className="slider-val-display ca">{fields.energy}</span>
              </div>
              <input type="range" min="1" max="10" value={fields.energy}
                onChange={(e) => setField('energy', +e.target.value)} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text3)', marginTop: 3 }}>
                <span>Exhausted</span><span>10/10</span>
              </div>
            </div>
            <div className="field" style={{ marginBottom: 14 }}>
              <div className="slider-header">
                <label>Sleep Last Night</label>
                <span className="slider-val-display ct">{fields.sleep} hrs</span>
              </div>
              <input type="range" min="3" max="12" step="0.5" value={fields.sleep}
                onChange={(e) => setField('sleep', +e.target.value)} />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <div className="slider-header">
                <label>Water Intake</label>
                <span className="slider-val-display cb">{parseFloat(fields.water).toFixed(1)} L</span>
              </div>
              <input type="range" min="0.5" max="5" step="0.5" value={fields.water}
                onChange={(e) => setField('water', +e.target.value)} />
            </div>
          </Card>

          <Card>
            <div className="card-label">Diet Today</div>
            <div className="field">
              <label>What did you eat?</label>
              <textarea
                placeholder="e.g. Breakfast: 3 eggs + moong dal chilla. Lunch: dal + 2 roti + sabzi + curd. Post-gym: paneer + 1 glass milk..."
                style={{ minHeight: 90 }}
                value={fields.diet}
                onChange={(e) => setField('diet', e.target.value)}
              />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label>Diet discipline</label>
              <div className="chip-group">
                {[
                  { val: 'Clean', label: '✅ Clean' },
                  { val: 'Light cheat', label: '⚠️ Light cheat' },
                  { val: 'Bad day', label: '❌ Bad day' },
                ].map(({ val, label }) => (
                  <div
                    key={val}
                    className={`chip${cheatStatus === val ? ' selected' : ''}`}
                    onClick={() => setCheatStatus(val)}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="card-label">Notes & Soreness</div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label>Any soreness, observations or PRs?</label>
              <textarea
                placeholder="e.g. Chest very sore. Increased bench to 30kg. Felt strong today..."
                style={{ minHeight: 72 }}
                value={fields.notes}
                onChange={(e) => setField('notes', e.target.value)}
              />
            </div>
          </Card>
        </div>

        {/* BUTTONS — always full width */}
        <div className="log-full btn-gap">
          <button className="btn btn-primary" onClick={() => handleSave(true)}>
            💾 Save & Get AI Analysis
          </button>
          <button className="btn btn-ghost" onClick={() => handleSave(false)}>
            Save without AI
          </button>
        </div>
      </div>
    </div>
  );
}
