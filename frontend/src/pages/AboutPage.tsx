import { Link } from 'react-router-dom'
import SectionHeading from '../components/ui/SectionHeading'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { useSiteMediaMap } from '../hooks/useCmsData'
import { SITE_MEDIA_FALLBACKS } from '../data/siteMediaSlots'
import handsLogo from '../assets/hands_logo.png'

export default function AboutPage() {
  const { t } = useI18n()
  const { mediaMap, loading: mediaLoading } = useSiteMediaMap()

  const heroImage = mediaMap.about_hero?.image_url || SITE_MEDIA_FALLBACKS.about_hero || ''

  const aboutLinks = [
    {
      title: t('about.cards.founderTitle'),
      description: t('about.cards.founderDesc'),
      path: '/about/founder',
      image:
        mediaMap.about_founder_card?.image_url ||
        mediaMap.founder_portrait?.image_url ||
        SITE_MEDIA_FALLBACKS.about_founder_card ||
        '',
    },
    {
      title: t('about.cards.historyTitle'),
      description: t('about.cards.historyDesc'),
      path: '/about/history',
      image:
        mediaMap.about_history_card?.image_url ||
        SITE_MEDIA_FALLBACKS.about_history_card ||
        '',
    },
    {
      title: t('about.cards.trustTitle'),
      description: t('about.cards.trustDesc'),
      path: '/about/trust',
      image:
        mediaMap.about_trust_card?.image_url ||
        SITE_MEDIA_FALLBACKS.about_trust_card ||
        '',
    },
    {
      title: t('about.cards.peopleTitle'),
      description: t('about.cards.peopleDesc'),
      path: '/about/people',
      image:
        mediaMap.about_people_card?.image_url ||
        SITE_MEDIA_FALLBACKS.about_people_card ||
        '',
    },
  ]

  return (
    <>
      {/* Premium Hero Section */}
      <section 
        className="relative flex min-h-[50vh] items-center justify-center bg-sage-950 overflow-hidden py-24"
        style={
          mediaLoading
            ? undefined
            : {
                backgroundImage: `url(${heroImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
        }
      >
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-cream-50">
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight mb-4 text-white">
            {t('about.heroTitle')}
          </h1>
          <p className="mx-auto max-w-2xl font-serif text-lg md:text-xl text-cream-100/90 leading-relaxed">
            {t('about.heroSubtitle')}
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label={t('about.label')}
            title={t('about.title')}
            description={t('about.description')}
          />

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="leading-relaxed text-sage-600 font-medium text-sm md:text-base">
              {t('about.body')}
            </p>
            
            {/* Styled Quote Box */}
            <div className="relative my-12 py-8 px-6 bg-cream-100 border-s-4 border-gold-500 rounded-e-lg max-w-2xl mx-auto shadow-sm">
              <p className="font-serif text-lg md:text-xl italic text-sage-800 leading-relaxed text-center font-medium">
                {t('about.quote')}
              </p>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            {aboutLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="group flex flex-col justify-between overflow-hidden rounded-sm border border-cream-300 bg-white shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden">
                    {mediaLoading ? (
                      <div aria-hidden="true" className="h-full w-full animate-pulse bg-sage-100" />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-103"
                      />
                    )}
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={handsLogo}
                        alt="Hands Logo Icon"
                        className="h-5 w-5 object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                      />
                      <h3 className="font-serif text-xl font-bold text-sage-900 group-hover:text-gold-600 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-sage-600 font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                <div className="px-8 pb-8 pt-2">
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-sage-700 group-hover:text-gold-600 transition-colors">
                    {t('about.readMore')}
                    <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
