import { Link } from 'react-router-dom'

const base =
  'flex items-center gap-2 px-4 text-muted transition-colors hover:text-fg'

// A button or a link for the top pill: icon + label (label hidden on phones)
function PillItem({
  Icon,
  label,
  to,
  href,
  download,
  disabled,
  className = '',
}) {
  const content = (
    <>
      <Icon size={16} aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
    </>
  )

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        aria-label={`${label} (coming soon)`}
        title="Coming soon"
        className={`${base} cursor-not-allowed opacity-50 ${className}`}
      >
        {content}
      </button>
    )
  }

  if (to) {
    return (
      <Link to={to} aria-label={label} className={`${base} ${className}`}>
        {content}
      </Link>
    )
  }

  return (
    <a
      href={href}
      download={download}
      aria-label={label}
      className={`${base} ${className}`}
    >
      {content}
    </a>
  )
}

export default PillItem
