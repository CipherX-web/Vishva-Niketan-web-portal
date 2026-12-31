import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { useI18n } from '../i18n/context'
import { useSiteMediaMap } from '../hooks/useCmsData'

export default function PeoplePage() {
  const { t } = useI18n()
  const { mediaMap, loading: mediaLoading } = useSiteMediaMap()

  const peopleList = [
    {
      name: t('people.p1Name'),
      role: t('people.p1Role'),
      description: t('people.p1Desc'),
      image:
        mediaMap.people_founder?.image_url || mediaMap.founder_portrait?.image_url || null,
    },
    {
      name: t('people.p2Name'),
      role: t('people.p2Role'),
      description: t('people.p2Desc'),
      image: mediaMap.people_leadership?.image_url || null,
    },
    {
      name: t('people.p3Name'),
      role: t('people.p3Role'),
      description: t('people.p3Desc'),
      image: mediaMap.people_volunteers?.image_url || null,
    },
  ]

  return (
    <>
      <PageHero
        title={t('people.heroTitle')}
        subtitle={t('people.heroSubtitle')}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label={t('people.label')}
            title={t('people.title')}
            description={t('people.description')}
          />

          <div className="grid gap-8 md:grid-cols-3">
            {peopleList.map((person) => (
              <div
                key={person.name}
                className="overflow-hidden rounded-2xl border border-sage-100 bg-white shadow-sm"
              >
                {mediaLoading ? (
                  <div aria-hidden="true" className="h-48 w-full animate-pulse bg-sage-100" />
                ) : person.image ? (
                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-48 w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-gradient-to-br from-sage-100 to-sage-200">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-sage-700 font-serif text-3xl font-semibold text-cream-50">
                      {person.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <p className="mb-1 text-sm font-medium tracking-wide text-gold-500 uppercase">
                    {person.role}
                  </p>
                  <h3 className="mb-3 font-serif text-xl font-semibold text-sage-900">
                    {person.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-sage-600">
                    {person.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
