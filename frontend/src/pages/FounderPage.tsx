import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { useI18n } from '../i18n/context'
import { useSiteMediaMap } from '../hooks/useCmsData'
import { SITE_MEDIA_FALLBACKS } from '../data/siteMediaSlots'

export default function FounderPage() {
  const { t } = useI18n()
  const { mediaMap } = useSiteMediaMap()

  const founderImg =
    mediaMap.founder_portrait?.image_url || SITE_MEDIA_FALLBACKS.founder_portrait || ''
  const founderAlt = mediaMap.founder_portrait?.alt_text || 'Dr A T Ariyaratne'

  return (
    <>
      <PageHero
        title={t('founder.heroTitle')}
        subtitle={t('founder.heroSubtitle')}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <img
                src={founderImg}
                alt={founderAlt}
                className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg"
              />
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
