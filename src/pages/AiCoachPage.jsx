import { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateLogAiAnalysis } from '../store/logsSlice';
import { showToast } from '../store/uiSlice';
import { callClaude, buildSystemPrompt } from '../services/claudeService';
import { getApiKey, setApiKey } from '../utils/storage';
import Card from '../components/common/Card';

const QUICK_PROMPTS = [
  { label: 'Full progress review',   text: 'Analyze my overall progress and give me an honest assessment' },
  { label: "Today's workout",        text: "Design today's exact workout for me based on my current phase" },
  { label: "Tomorrow's meal plan",   text: 'Give me a full Gujarati vegetarian meal plan for tomorrow to maximize muscle building and fat loss' },
  { label: 'Improve push-ups',       text: 'How can I improve my push-ups from where I am now? Give me a specific daily protocol' },
  { label: 'Tired today',            text: 'I feel very sore and tired today. What should I do?' },
  { label: 'Abs by May?',            text: 'Am I on track to see visible abs by May? What must I do differently?' },
  { label: 'Motivation boost',       text: 'Give me a motivational speech — I feel like giving up' },
  { label: 'My mistakes',            text: 'What are the biggest mistakes I am making based on my logs?' },
];

function renderAI(text) {
  return text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
}

export default function AiCoachPage() {
  const logs = useSelector((state) => state.logs.entries);
  const dispatch = useDispatch();
  const chatBoxRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      type: 'ai',
      html: '<b>Coach online.</b> I\'m your AI trainer powered by Claude. I know your goals — build a shredded, athletic body with visible abs by May. I know your starting point — 5 push-ups, 0 pull-ups. Tell me how today\'s session went, or ask me anything. Let\'s get to work. 💪',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(getApiKey());

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const addMsg = (type, html) => {
    setMessages((prev) => [...prev, { type, html }]);
  };

  const sendMessage = async (text) => {
    const msg = text.trim();
    if (!msg || loading) return;
    setInput('');

    if (!getApiKey()) {
      addMsg('ai', 'Please add your Anthropic API key first. Scroll down to <b>API Key</b> section below, or go to <b>Settings</b>.');
      return;
    }

    addMsg('user', msg);
    setLoading(true);
    try {
      const systemPrompt = buildSystemPrompt(logs);
      const response = await callClaude(msg, systemPrompt);
      addMsg('ai', renderAI(response));
    } catch (e) {
      addMsg('ai', `Error: ${e.message}. Check your API key.`);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveKey = () => {
    const k = apiKeyInput.trim();
    if (!k) { dispatch(showToast('Enter a valid API key')); return; }
    setApiKey(k);
    dispatch(showToast('API key saved ✅'));
  };

  return (
    <div className="page active" id="page-ai">
      <div className="desk-page-header">
        <div className="section-title">AI COACH</div>
        <div className="section-sub">Powered by Claude · Knows your full history</div>
      </div>

      <div className="ai-layout">
        {/* Chat */}
        <div>
          <Card accent>
            <div className="chat-scroll" ref={chatBoxRef}>
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`msg ${m.type === 'ai' ? 'msg-ai' : 'msg-user'}`}
                  dangerouslySetInnerHTML={{ __html: m.html }}
                />
              ))}
              {loading && (
                <div className="msg msg-ai">
                  <span className="tdot" /><span className="tdot" /><span className="tdot" />
                </div>
              )}
            </div>
            <div className="chat-input-row">
              <input
                className="chat-input"
                placeholder="Ask your coach anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
                }}
              />
              <button className="chat-send" onClick={() => sendMessage(input)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </Card>
        </div>

        {/* Sidebar: quick prompts + API key */}
        <div>
          <Card>
            <div className="card-label">Quick Asks</div>
            <div className="chip-group">
              {QUICK_PROMPTS.map((p) => (
                <div key={p.label} className="chip" onClick={() => sendMessage(p.text)}>
                  {p.label}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="card-label">API Key</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 6 }}>
              Required to activate AI coaching. Get a free key at console.anthropic.com
            </div>
            <input
              className="key-input"
              type="password"
              placeholder="sk-ant-..."
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
            />
            <button className="btn btn-primary btn-sm" style={{ marginTop: 9 }} onClick={handleSaveKey}>
              Save Key
            </button>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 6 }}>
              Stored locally on your device only.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
