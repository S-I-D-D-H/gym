// colorClass: 'tg' | 'tr' | 'ta' | 'to' | 'tb' | 'tp'
export default function Tag({ label, colorClass }) {
  return <span className={`tag ${colorClass}`}>{label}</span>;
}
