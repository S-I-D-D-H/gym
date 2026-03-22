export default function ProgressBar({ name, current, goal, unit = '', fillClass }) {
  const pct = Math.min(100, goal ? (current / goal) * 100 : 0);
  return (
    <div className="prog-item">
      <div className="prog-header">
        <span className="prog-name">{name}</span>
        <span className="prog-vals">
          {current} / {goal}{unit}
        </span>
      </div>
      <div className="prog-track">
        <div className={`prog-fill ${fillClass}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
