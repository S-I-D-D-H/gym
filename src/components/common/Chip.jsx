export default function Chip({ label, selected, onToggle }) {
  return (
    <div
      className={`chip${selected ? ' selected' : ''}`}
      onClick={onToggle}
    >
      {label}
    </div>
  );
}
