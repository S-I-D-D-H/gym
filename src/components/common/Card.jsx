export default function Card({ children, accent = false, style, className = '' }) {
  return (
    <div
      className={`card${accent ? ' card-accent' : ''}${className ? ' ' + className : ''}`}
      style={style}
    >
      {children}
    </div>
  );
}
