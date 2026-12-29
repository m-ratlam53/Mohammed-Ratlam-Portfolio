import { useState } from 'react'
import { Link } from 'react-router-dom'
import { person } from '../data'
import { toggleTheme, useTheme } from '../theme'
import Icon from './Icon'

const links = ['Projects', 'Skills', 'Experience', 'About', 'Contact']

export default function Header() {
  const theme = useTheme()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const iconBtn = 'grid size-11 place-items-center rounded-lg hover:bg-line/60'

  return (
    <header className="sticky top-0 z-40 bg-bg" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="wrap">
        <div className="flex h-18 items-center justify-between gap-4 border-b border-line">
          <Link to="/" onClick={close} className="font-display text-lg font-bold whitespace-nowrap sm:text-xl">
            {person.name}
          </Link>
          <nav aria-label="Main" className="hidden gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l} to={`/#${l.toLowerCase()}`} className="rounded-lg px-3.5 py-2.5 text-base hover:bg-line/60">
                {l}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" onClick={toggleTheme} className={iconBtn} aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}>
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
            </button>
            <span className="hidden lg:block">
              <a href={person.resume} target="_blank" rel="noreferrer" className="btn">Resume</a>
            </span>
            <button type="button" className={`${iconBtn} lg:hidden`} aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
              <Icon name={open ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </div>
        {open && (
          <nav id="menu" aria-label="Main" className="flex flex-col border-b border-line py-3 lg:hidden">
            {links.map((l) => (
              <Link key={l} to={`/#${l.toLowerCase()}`} onClick={close} className="py-3 font-display text-2xl font-bold">
                {l}
              </Link>
            ))}
            <a href={person.resume} target="_blank" rel="noreferrer" className="btn mt-3 mb-2">Resume</a>
          </nav>
        )}
      </div>
    </header>
  )
}
