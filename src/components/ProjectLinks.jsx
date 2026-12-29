import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import Icon from './Icon'

export default function ProjectLinks({ p }) {
  const navigate = useNavigate()
  const to = `/projects/${p.slug}`

  const open = (e) => {
    if (!document.startViewTransition || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    document.startViewTransition(() => flushSync(() => navigate(to)))
  }

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link to={to} onClick={open} className="btn border-transparent bg-white text-[#111] hover:bg-white/85" aria-label={`Read case study: ${p.name}`}>
        Read case study <Icon name="right" />
      </Link>
      <a href={p.url ?? p.code} target="_blank" rel="noreferrer" className="link text-white" aria-label={`${p.url ? 'Visit site' : 'View code'}: ${p.name} (opens in a new tab)`}>
        {p.url ? 'Visit site' : 'View code'} <Icon name="out" />
      </a>
    </div>
  )
}
