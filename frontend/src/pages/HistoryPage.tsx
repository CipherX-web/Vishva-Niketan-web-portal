import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { useI18n } from '../i18n/context'

export default function HistoryPage() {
  const { t } = useI18n()

  const timeline = [
    { year: t('history.t1Year'), title: t('history.t1Title'), description: t('history.t1Desc') },
    { year: t('history.t2Year'), title: t('history.t2Title'), description: t('history.t2Desc') },
    { year: t('history.t3Year'), title: t('history.t3Title'), description: t('history.t3Desc') },
  ]

  return (
    <>
      <PageHero
        title={t('history.heroTitle')}
        subtitle={t('history.heroSubtitle')}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label={t('history.label')}
            title={t('history.title')}
            description={t('history.description')}
          />

          <div className="relative mx-auto max-w-3xl">
            <div className="absolute top-0 start-8 h-full w-0.5 bg-sage-200 md:start-1/2 md:-translate-x-px" />
            {timeline.map((event, index) => (
              <div
                key={event.year}
                className={`relative mb-12 flex items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden flex-1 md:block" />
                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-sage-700 px-2 text-center font-serif text-sm font-bold text-cream-50 shadow-md">
                  {event.year}
                </div>
                <div className="flex-1 rounded-2xl border border-sage-100 bg-white p-6 shadow-sm">
                  <h3 className="mb-2 font-serif text-xl font-semibold text-sage-900">
                    {event.title}
                  </h3>
                  <p className="leading-relaxed text-sage-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl rounded-2xl bg-sage-50 p-8">
            <h3 className="mb-4 font-serif text-2xl font-semibold text-sage-900">
              {t('history.connectedTitle')}
            </h3>
            <p className="leading-relaxed text-sage-600">
              {t('history.connectedDesc')}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
