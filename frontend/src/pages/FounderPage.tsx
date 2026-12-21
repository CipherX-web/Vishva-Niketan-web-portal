import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { useI18n } from '../i18n/context'

export default function FounderPage() {
  const { t } = useI18n()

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
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
                alt="Dr A T Ariyaratne"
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
