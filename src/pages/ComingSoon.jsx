import BackLink from '../components/BackLink.jsx'

function ComingSoon({ title }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center px-6 py-6">
      <BackLink />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <h1 className="text-4xl font-medium tracking-tight text-fg">{title}</h1>
        <p className="text-muted">This page is coming soon.</p>
      </div>
    </div>
  )
}

export default ComingSoon
