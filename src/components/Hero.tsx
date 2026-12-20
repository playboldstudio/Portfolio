import { profile } from '../data/apps'
import { useAppCatalogue } from '../hooks/AppCatalogue'
import { ArrowRight, Mail } from './Icons'

export function Hero() {
  const { apps } = useAppCatalogue()
  const publishedCount = apps.filter(
    (app) => app.status === 'AVAILABLE' && app.playStoreUrl,
  ).length

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-14 sm:pt-28 md:pt-36 md:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-overlay" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <span
            data-reveal
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-muted"
          >
            <span className="size-1.5 rounded-full bg-leaf animate-pulse-dot" />
            Available for new projects
          </span>

          <h1
            data-reveal
            className="mt-5 font-display text-[2.6rem] leading-[1.04] font-bold tracking-[-0.035em] sm:text-5xl lg:text-6xl"
          >
            I build useful
            <br />
            <span className="text-gradient">Android apps.</span>
          </h1>

          <p data-reveal className="mt-5 max-w-xl text-base text-muted sm:text-lg">
            Hi — I'm an indie developer and the maker behind{' '}
            <strong className="font-semibold text-white">{profile.name}</strong>. I design and
            ship apps that solve real, everyday problems for real people.
          </p>

          <div data-reveal className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#apps"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-accent to-accent-2 px-6 text-[15px] font-semibold text-[#1a0b06] shadow-[0_10px_30px_rgba(242,92,110,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(242,92,110,0.38)]"
            >
              Explore my apps
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
            >
              Get in touch
              <Mail className="size-4" />
            </a>
          </div>

          <dl data-reveal className="mt-9 flex max-w-md items-start gap-7 sm:gap-10">
            <div>
              <dt className="sr-only">Published apps</dt>
              <dd className="font-display text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                {publishedCount}
              </dd>
              <dd className="mt-0.5 text-xs text-muted-dim sm:text-[13px]">Published apps</dd>
            </div>
            <div>
              <dt className="sr-only">Studio projects</dt>
              <dd className="font-display text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                {apps.length}
              </dd>
              <dd className="mt-0.5 text-xs text-muted-dim sm:text-[13px]">Studio projects</dd>
            </div>
            <div>
              <dt className="sr-only">Platform</dt>
              <dd className="font-display text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                Android
              </dd>
              <dd className="mt-0.5 text-xs text-muted-dim sm:text-[13px]">Built with care</dd>
            </div>
          </dl>
        </div>

        <div
          data-reveal
          className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center sm:h-80 lg:h-[420px] lg:max-w-none"
          aria-hidden="true"
        >
          <div className="absolute size-56 rounded-full bg-[radial-gradient(circle,rgba(255,138,91,0.28),transparent_68%)] blur-xl sm:size-72 lg:size-80" />

          <div className="absolute top-[8%] left-[12%] z-20 size-28 animate-float-a overflow-hidden rounded-[26%] shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:size-36 lg:size-44">
            <img
              src="/assets/promptlyai.png"
              alt=""
              width={176}
              height={176}
              className="size-full object-cover"
            />
          </div>

          <div className="absolute right-[10%] bottom-[8%] z-30 size-24 animate-float-b overflow-hidden rounded-[26%] shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:size-28 lg:size-36">
            <img
              src="/assets/farmerfriend.png"
              alt=""
              width={144}
              height={144}
              className="size-full object-cover"
            />
          </div>

          <div className="absolute top-[6%] right-[12%] size-20 animate-float-b overflow-hidden rounded-[26%] opacity-50 ring-1 ring-white/10 blur-[1px]">
            <img
              src="/assets/promptlyai.png"
              alt=""
              width={80}
              height={80}
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
