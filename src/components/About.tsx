import type { ComponentType, SVGProps } from 'react'
import { profile } from '../data/apps'
import { useAppCatalogue } from '../hooks/AppCatalogue'
import { Instagram, Mail, PlayStore } from './Icons'

const skills = ['Android', 'Kotlin', 'Jetpack Compose', 'Product Design', 'App Publishing']

interface ContactLink {
  label: string
  value: string
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  external: boolean
}

export function About() {
  const { apps } = useAppCatalogue()
  const contactLinks: ContactLink[] = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
    ...apps
      .filter((app) => app.instagram && app.instagramHandle)
      .map((app) => ({
        label: app.name,
        value: app.instagramHandle!,
        href: app.instagram!,
        icon: Instagram,
        external: true,
      })),
    {
      label: 'Google Play',
      value: profile.name,
      href: profile.playDeveloper,
      icon: PlayStore,
      external: true,
    },
  ]

  return (
    <section id="about" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div data-reveal className="mb-10 max-w-2xl md:mb-12">
          <span className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">About</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            A little about me
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div data-reveal className="card-surface rounded-3xl border border-white/10 p-6 sm:p-9">
            <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              Designing &amp; building for Android
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              I'm an indie developer and the founder of{' '}
              <strong className="font-semibold text-white">{profile.name}</strong>. I enjoy turning
              small ideas into polished, easy-to-use apps — from an AI prompt marketplace to tools
              that solve everyday problems.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              I care about clean interfaces, fast performance, and making technology feel
              approachable. Every app I ship starts with one question: does this make someone's
              day a little easier?
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-white"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div
            id="contact"
            data-reveal
            className="card-surface rounded-3xl border border-white/10 p-6 sm:p-9"
          >
            <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              Let's connect
            </h3>
            <p className="mt-4 text-sm text-muted sm:text-base">
              Have a question, idea, or collaboration in mind? Reach out through any of these.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {contactLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex min-h-14 items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-white/20 hover:bg-white/[0.08]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="size-[19px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted-dim">{link.label}</span>
                      <span className="block truncate text-sm font-medium">{link.value}</span>
                    </span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
