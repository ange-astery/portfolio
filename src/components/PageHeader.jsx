function PageHeader({ title, intro }) {
  return (
    <header className="mb-10">
      <h1 className="text-5xl font-medium tracking-tight text-fg sm:text-6xl">{title}</h1>
      <p className="mt-3 text-lg text-muted">{intro}</p>
    </header>
  )
}

export default PageHeader
