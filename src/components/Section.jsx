function Section({ title, children }) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 text-2xl font-medium tracking-tight text-fg">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default Section
