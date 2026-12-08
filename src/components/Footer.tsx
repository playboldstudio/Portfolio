import { profile } from '../data/apps'

export function Footer() {
  return (
    <footer className="safe-bottom border-t border-white/10 py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center text-[13px] text-muted-dim sm:flex-row sm:text-left">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <nav className="flex gap-5" aria-label="Footer">
          <a href="#apps" className="transition hover:text-white">
            Apps
          </a>
          <a href="#about" className="transition hover:text-white">
            About
          </a>
          <a href={`mailto:${profile.email}`} className="transition hover:text-white">
            Email
          </a>
        </nav>
      </div>
    </footer>
  )
}
