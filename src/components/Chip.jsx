function Chip({ children }) {
  return (
    <li className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-fg">
      {children}
    </li>
  )
}

export default Chip
