import { Link } from 'react-router'

export default function PrimaryButton({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
}) {
  const baseClass =
    variant === 'primary'
      ? 'inline-flex items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500/25'
      : 'inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10'

  const finalClass = `${baseClass} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={finalClass}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={finalClass}>
        {children}
      </a>
    )
  }

  return <button className={finalClass}>{children}</button>
}