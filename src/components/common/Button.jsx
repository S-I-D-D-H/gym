// variant: 'primary' | 'ghost' | 'danger'
// size: 'normal' | 'sm'
export default function Button({ children, onClick, variant = 'primary', size = 'normal', style, type = 'button' }) {
  const cls = [
    'btn',
    variant === 'primary' ? 'btn-primary' : variant === 'ghost' ? 'btn-ghost' : 'btn-danger',
    size === 'sm' ? 'btn-sm' : '',
  ].filter(Boolean).join(' ');

  return (
    <button className={cls} style={style} onClick={onClick} type={type}>
      {children}
    </button>
  );
}
