import type { AppInfo, Accent } from '../data/apps'
import { apps } from '../data/apps'
import { Instagram, PlayStore } from './Icons'

const accentStyles: Record<Accent, { glow: string; iconShadow: string; play: string; hover: string }> = {
  promptly: {
    glow: 'from-accent/25',
    iconShadow: 'shadow-[0_12px_30px_rgba(242,92,110,0.35)]',
    play: 'bg-white text-ink hover:shadow-[0_12px_26px_rgba(255,255,255,0.14)]',
    hover: 'md:hover:border-accent/40',
  },
  farmer: {
    glow: 'from-leaf/25',
    iconShadow: 'shadow-[0_12px_30px_rgba(30,122,60,0.4)]',
    play: 'bg-gradient-to-br from-leaf to-leaf-2 text-[#04160a] hover:shadow-[0_12px_26px_rgba(124,194,67,0.28)]',
    hover: 'md:hover:border-leaf/40',
  },
}

function AppCard({ app }: { app: AppInfo }) {
  const accent = accentStyles[app.accent]

  return (
    <article
      data-reveal
      className={`card-surface group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 p-5 transition duration-300 sm:p-7 md:hover:-translate-y-1.5 md:hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] ${accent.hover}`}
    >
      <div
        className={`pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-70 blur-2xl`}
        aria-hidden="true"
      />

      <div className="relative flex items-center gap-4">
        <div
          className={`size-16 shrink-0 overflow-hidden rounded-[20px] ring-1 ring-white/10 sm:size-[76px] ${accent.iconShadow}`}
        >
          <img
            src={app.icon}
            alt={`${app.name} app icon`}
            width={76}
            height={76}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{app.name}</h3>
          <p className="mt-0.5 text-xs font-medium text-muted-dim sm:text-[13px]">{app.category}</p>
        </div>
      </div>

      <p className="relative mt-5 text-sm leading-relaxed text-muted sm:text-[15px]">
        {app.description}
      </p>

      <ul className="relative mt-5 flex flex-wrap gap-2">
        {app.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto flex flex-col gap-2 pt-6 sm:flex-row">
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition hover:-translate-y-0.5 ${accent.play}`}
        >
          <PlayStore className="size-[18px]" />
          View on Google Play
        </a>
        <a
          href={app.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow ${app.name} on Instagram`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
        >
          <Instagram className="size-[18px]" />
          Instagram
        </a>
      </div>
    </article>
  )
}

export function Apps() {
  return (
    <section id="apps" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div data-reveal className="mb-10 max-w-2xl md:mb-12">
          <span className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
            My Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            Apps on Google Play
          </h2>
          <p className="mt-3 text-base text-muted">
            Two apps built with a focus on simplicity, usefulness, and a clean experience. Tap
            any card to open it on the Play Store.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {apps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </div>
    </section>
  )
}
