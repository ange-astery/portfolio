function Section({ title, children }) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 text-sm font-medium tracking-widest text-muted uppercase">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default Section
