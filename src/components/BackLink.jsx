import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function BackLink({ to = '/', label = 'Back' }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm text-muted backdrop-blur transition-colors hover:text-fg"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      {label}
    </Link>
  )
}

export default BackLink
