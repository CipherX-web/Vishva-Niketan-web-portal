import { Link } from 'react-router-dom'
import SectionHeading from '../components/ui/SectionHeading'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n/context'
import handsLogo from '../assets/hands_logo.png'

export default function AboutPage() {
  const { t } = useI18n()

  const aboutLinks = [
    {
      title: t('about.cards.founderTitle'),
      description: t('about.cards.founderDesc'),
      path: '/about/founder',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    },
    {
      title: t('about.cards.historyTitle'),
      description: t('about.cards.historyDesc'),
      path: '/about/history',
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
    },
    {
      title: t('about.cards.trustTitle'),
      description: t('about.cards.trustDesc'),
      path: '/about/trust',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80',
    },
    {
      title: t('about.cards.peopleTitle'),
      description: t('about.cards.peopleDesc'),
      path: '/about/people',
      image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80',
    },
  ]

  return (
    <>
      {/* Premium Hero Section */}
      <section 
        className="relative flex min-h-[50vh] items-center justify-center bg-sage-950 overflow-hidden py-24"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600&q=80)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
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
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                    />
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
