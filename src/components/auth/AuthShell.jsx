import { useEffect, useRef, useState } from 'react';

const QUOTES = [
  { text: "The only bad workout is the one that didn't happen.", author: "— Unknown" },
  { text: "Pain is temporary. Pride is forever.", author: "— Unknown" },
  { text: "Your body can stand almost anything. It's your mind you have to convince.", author: "— Unknown" },
  { text: "Don't stop when you're tired. Stop when you're done.", author: "— Unknown" },
  { text: "Train insane or remain the same.", author: "— Unknown" },
  { text: "Sweat is just fat crying.", author: "— Unknown" },
];

/* ── Animated SVG weightlifter ── */
function Lifter() {
  return (
    <svg
      className="lifter-svg"
      viewBox="0 0 200 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Barbell weights — left */}
      <rect className="lft-weight-outer-l" x="8"  y="68" width="18" height="44" rx="4" fill="var(--accent)" opacity="0.9"/>
      <rect className="lft-weight-inner-l" x="26" y="74" width="10" height="32" rx="3" fill="var(--accent2)" opacity="0.85"/>
      {/* Barbell weights — right */}
      <rect className="lft-weight-outer-r" x="174" y="68" width="18" height="44" rx="4" fill="var(--accent)" opacity="0.9"/>
      <rect className="lft-weight-inner-r" x="164" y="74" width="10" height="32" rx="3" fill="var(--accent2)" opacity="0.85"/>
      {/* Bar */}
      <rect className="lft-bar" x="36" y="86" width="128" height="8" rx="4" fill="var(--text2)"/>

      {/* Body — torso */}
      <rect className="lft-torso" x="84" y="128" width="32" height="52" rx="10" fill="var(--text)"/>

      {/* Shorts */}
      <rect className="lft-shorts" x="82" y="164" width="36" height="24" rx="6" fill="var(--accent)" opacity="0.9"/>

      {/* Head */}
      <circle className="lft-head" cx="100" cy="116" r="18" fill="var(--text)"/>
      {/* Face details */}
      <circle cx="94" cy="114" r="2.5" fill="var(--bg)"/>
      <circle cx="106" cy="114" r="2.5" fill="var(--bg)"/>
      <path d="M94 121 Q100 125 106 121" stroke="var(--bg)" strokeWidth="2" strokeLinecap="round"/>

      {/* Arms */}
      <line className="lft-arm-l" x1="84"  y1="136" x2="54"  y2="94" stroke="var(--text)" strokeWidth="10" strokeLinecap="round"/>
      <line className="lft-arm-r" x1="116" y1="136" x2="146" y2="94" stroke="var(--text)" strokeWidth="10" strokeLinecap="round"/>

      {/* Legs */}
      <line className="lft-leg-l" x1="90"  y1="188" x2="84"  y2="240" stroke="var(--text)" strokeWidth="11" strokeLinecap="round"/>
      <line className="lft-leg-r" x1="110" y1="188" x2="116" y2="240" stroke="var(--text)" strokeWidth="11" strokeLinecap="round"/>

      {/* Feet */}
      <ellipse cx="80"  cy="244" rx="14" ry="7" fill="var(--text2)"/>
      <ellipse cx="120" cy="244" rx="14" ry="7" fill="var(--text2)"/>

      {/* Sweat drops — animate in */}
      <circle className="lft-sweat1" cx="120" cy="108" r="3" fill="#5b9cf6" opacity="0"/>
      <circle className="lft-sweat2" cx="126" cy="118" r="2" fill="#5b9cf6" opacity="0"/>

      {/* Glow ring under feet */}
      <ellipse cx="100" cy="250" rx="46" ry="8" fill="var(--accent)" opacity="0.07"/>
    </svg>
  );
}

/* ── Floating stat badges ── */
const STATS = [
  { label: 'WORKOUTS LOGGED',  val: '12K+', color: 'var(--accent)' },
  { label: 'CALORIES BURNED',  val: '2.4M', color: 'var(--orange)' },
  { label: 'STREAKS CRUSHED',  val: '890+', color: 'var(--teal)' },
];

export default function AuthShell({ children }) {
  const canvasRef   = useRef(null);
  const [quoteIdx,  setQuoteIdx]  = useState(0);
  const [fadeQuote, setFadeQuote] = useState(true);

  /* Particle canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,  y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,  dy: (Math.random() - 0.5) * 0.3,
      a: Math.random() * 0.45 + 0.08,
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pts) {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,241,53,${p.a})`; ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      }
      animId = requestAnimationFrame(draw);
    }
    draw();

    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animId); };
  }, []);

  /* Quote rotator */
  useEffect(() => {
    const interval = setInterval(() => {
      setFadeQuote(false);
      setTimeout(() => {
        setQuoteIdx(i => (i + 1) % QUOTES.length);
        setFadeQuote(true);
      }, 400);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  const q = QUOTES[quoteIdx];

  return (
    <div className="auth-shell">
      <canvas ref={canvasRef} className="auth-particle-canvas" />

      <div className="auth-split">

        {/* ══ LEFT PANEL — motivation ══ */}
        <div className="auth-motive-panel">
          {/* Top logo (mobile is hidden via CSS, desktop shows here) */}
          <div className="auth-motive-logo">
            <span className="auth-logo">GRIND</span>
            <span className="auth-logo-dot">.</span>
          </div>
          <p className="auth-tagline">FORGE YOUR LIMITS</p>

          {/* Animated weightlifter */}
          <div className="lifter-wrap">
            <Lifter />
            {/* Shadow pulse on floor */}
            <div className="lifter-shadow" />
          </div>

          {/* Rotating quote */}
          <div className="motive-quote-block" style={{ opacity: fadeQuote ? 1 : 0 }}>
            <p className="motive-quote-text">"{q.text}"</p>
            <p className="motive-quote-author">{q.author}</p>
          </div>

          {/* Stats row */}
          <div className="motive-stats">
            {STATS.map(s => (
              <div key={s.label} className="motive-stat">
                <span className="motive-stat-val" style={{ color: s.color }}>{s.val}</span>
                <span className="motive-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ══ RIGHT PANEL — auth card ══ */}
        <div className="auth-form-panel">
          {/* Mobile-only logo (hidden on desktop) */}
          <div className="auth-mobile-logo">
            <div className="auth-logo-wrap">
              <span className="auth-logo">GRIND</span>
              <span className="auth-logo-dot">.</span>
            </div>
            <p className="auth-tagline">FORGE YOUR LIMITS</p>
          </div>

          {/* Glow orb behind card */}
          <div className="auth-glow-orb" />

          {children}
        </div>
      </div>
    </div>
  );
}
