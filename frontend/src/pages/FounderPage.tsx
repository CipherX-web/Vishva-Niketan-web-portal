import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { useI18n } from '../i18n/context'
import { useSiteMediaMap } from '../hooks/useCmsData'
import { SITE_MEDIA_FALLBACKS } from '../data/siteMediaSlots'

export default function FounderPage() {
  const { t } = useI18n()
  const { mediaMap, loading: mediaLoading } = useSiteMediaMap()

  const founderImg =
    mediaMap.founder_portrait?.image_url || SITE_MEDIA_FALLBACKS.founder_portrait || ''
  const founderAlt = mediaMap.founder_portrait?.alt_text || 'Dr A T Ariyaratne'

  return (
    <>
      <PageHero
        title={t('founder.heroTitle')}
        subtitle={t('founder.heroSubtitle')}
      />

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-12">
            <div className="mx-auto w-full max-w-sm lg:mx-0">
              {mediaLoading ? (
                <div
                  aria-hidden="true"
                  className="aspect-[4/5] max-h-[70vh] w-full animate-pulse rounded-2xl bg-cream-200/80 shadow-lg"
                />
              ) : (
                <img
                  src={founderImg}
                  alt={founderAlt}
                  className="aspect-[4/5] max-h-[70vh] w-full rounded-2xl object-cover object-top shadow-lg"
                />
              )}
            </div>
            <div>
              <SectionHeading
                label={t('founder.label')}
                title={t('founder.title')}
                align="left"
              />
              <div className="space-y-4 leading-relaxed text-sage-600">
                <p>{t('founder.p1')}</p>
                <p>{t('founder.p2')}</p>
                <p>{t('founder.p3')}</p>
                <p>{t('founder.p4')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
