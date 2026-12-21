import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { Heart, Globe, HandHeart } from 'lucide-react'
import { useI18n } from '../i18n/context'

export default function TrustPage() {
  const { t } = useI18n()

  const objectives = [
    { icon: Heart, title: t('trust.obj1Title'), description: t('trust.obj1Desc') },
    { icon: Globe, title: t('trust.obj2Title'), description: t('trust.obj2Desc') },
    { icon: HandHeart, title: t('trust.obj3Title'), description: t('trust.obj3Desc') },
  ]

  return (
    <>
      <PageHero
        title={t('trust.heroTitle')}
        subtitle={t('trust.heroSubtitle')}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label={t('trust.label')}
            title={t('trust.title')}
            description={t('trust.description')}
          />

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="leading-relaxed text-sage-600">
              {t('trust.body')}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {objectives.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-sage-100 bg-white p-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sage-100 text-sage-600">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 font-serif text-xl font-semibold text-sage-900">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-sage-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
