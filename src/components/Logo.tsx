import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site'

type LogoProps = {
  compact?: boolean
  to?: string
}

export function Logo({ compact = false, to = '/' }: LogoProps) {
  return (
    <Link to={to} className={`brand-logo${compact ? ' brand-logo--compact' : ''}`} aria-label={`${siteConfig.brand.name} home`}>
      <img className="brand-mark-img" src="/logo-mark.png" alt="" />
      <img className="brand-wordmark" src="/logo-wordmark.png" alt="" />
    </Link>
  )
}
