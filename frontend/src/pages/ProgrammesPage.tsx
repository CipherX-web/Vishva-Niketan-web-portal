import { Link } from 'react-router-dom'
import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import ProgrammeCard from '../components/ui/ProgrammeCard'
import { programmes as defaultProgrammes } from '../data/content'
import { useI18n } from '../i18n/context'
import { usePublishedProgrammes } from '../hooks/useCmsData'

export default function ProgrammesPage() {
  const { t } = useI18n()
  const { programmes: cmsProgrammes } = usePublishedProgrammes()
  const hasCmsProgrammes = cmsProgrammes.length > 0

  return (
    <>
      <PageHero
        title={t('programmes.heroTitle')}
        subtitle={t('programmes.heroSubtitle')}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label={t('programmes.label')}
            title={t('programmes.title')}
            description={t('programmes.description')}
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hasCmsProgrammes
              ? cmsProgrammes.map((programme) => (
                  <ProgrammeCard
                    key={programme.id}
                    icon={programme.icon}
                    title={programme.title}
                    description={programme.description}
                    imageUrl={programme.image_url}
                  />
                ))
              : defaultProgrammes.map((programme, idx) => (
                  <ProgrammeCard
                    key={programme.title}
                    icon={programme.icon}
                    title={t(`programmes.p${idx}Title`, programme.title)}
                    description={t(`programmes.p${idx}Desc`, programme.description)}
                  />
                ))}
          </div>

          <div className="mt-16 rounded-2xl bg-sage-50 p-8 text-center md:p-12">
            <h3 className="mb-3 font-serif text-2xl font-semibold text-sage-900">
              {t('programmes.ctaTitle')}
            </h3>
            <p className="mx-auto mb-6 max-w-xl text-sage-600">
              {t('programmes.ctaDesc')}
            </p>
            <Link
              to="/connect"
              className="inline-block rounded-full bg-sage-700 px-8 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-sage-600"
            >
              {t('programmes.ctaButton')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
