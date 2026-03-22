export default function StatBox({ value, unit, label, delta, deltaType, colorClass }) {
  return (
    <div className="stat-box">
      <div className={`stat-val ${colorClass}`}>
        {value}
        {unit && <span className="stat-unit">{unit}</span>}
      </div>
      <div className="stat-label">{label}</div>
      {delta && (
        <div className={`stat-delta${deltaType ? ' ' + deltaType : ''}`}>{delta}</div>
      )}
    </div>
  );
}
