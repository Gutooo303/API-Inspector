export default function Button({
  variant = 'secondary',
  icon: Icon,
  children,
  className = '',
  type = 'button',
  ...resto
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`.trim()}
      {...resto}
    >
      {Icon && <Icon size={16} aria-hidden="true" />}
      {children}
    </button>
  )
}
