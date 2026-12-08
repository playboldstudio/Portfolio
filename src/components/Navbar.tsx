import { useEffect, useState } from 'react'
import { profile } from '../data/apps'
import { Close, Menu } from './Icons'

const links = [
  { label: 'Apps', href: '#apps' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-white/10 bg-ink/80 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="safe-top">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a
            href="#home"
            className="flex items-center gap-3"
            aria-label="Back to top"
            onClick={() => setOpen(false)}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 font-display text-lg font-bold text-[#180a05] shadow-[0_6px_22px_rgba(255,138,91,0.35)]">
              P
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-bold tracking-tight">
                {profile.shortName}
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-muted-dim">
                {profile.navSub}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.playDeveloper}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex min-h-10 items-center rounded-xl bg-white px-4 text-sm font-semibold text-ink transition hover:opacity-90"
            >
              Google Play
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden px-4 transition-[max-height,opacity] duration-300 md:hidden ${
          open ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          className="rounded-2xl border border-white/10 bg-ink-soft/95 p-2 backdrop-blur-xl"
          aria-label="Mobile"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center rounded-xl px-4 text-[15px] font-medium text-muted transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.playDeveloper}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-1 flex min-h-12 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-ink"
          >
            Google Play
          </a>
        </nav>
      </div>
    </header>
  )
}
