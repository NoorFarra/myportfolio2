export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75 ${className}`.trim()}
    >
      {children}
    </span>
  )
}