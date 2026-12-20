import { useAppCatalogue } from '../hooks/AppCatalogue'

export function CallToAction() {
  const { apps } = useAppCatalogue()
  const availableApps = apps.filter(
    (app) => app.status === 'AVAILABLE' && app.playStoreUrl,
  )

  return (
    <section className="pt-10 pb-20">
      <div className="mx-auto max-w-6xl px-5">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[28px] border border-white/10 px-6 py-12 text-center sm:px-10 sm:py-14"
          style={{
            background:
              'radial-gradient(ellipse at 20% 0%, rgba(255,138,91,0.16), transparent 55%), radial-gradient(ellipse at 85% 100%, rgba(124,194,67,0.14), transparent 55%), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
          }}
        >
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            Try our apps today
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted sm:text-base">
            Explore the apps currently available on Google Play. If you enjoy one, a review goes a
            long way.
          </p>

          {availableApps.length > 0 && (
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              {availableApps.map((app) => (
                <a
                  key={app.id}
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-[15px] font-semibold transition hover:-translate-y-0.5 ${
                    app.accent === 'promptly'
                      ? 'bg-gradient-to-br from-accent to-accent-2 text-[#1a0b06] shadow-[0_10px_30px_rgba(242,92,110,0.28)]'
                      : 'border border-white/10 bg-white/5 text-white hover:border-white/20 hover:bg-white/10'
                  }`}
                >
                  Get {app.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
