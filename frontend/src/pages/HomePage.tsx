import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { usePublishedEvents, useSiteMediaMap } from '../hooks/useCmsData'

// Assets imports (fallbacks when site_media slots are unset)
import heroGate from '../assets/hero_gate.png'
import zenStone from '../assets/zen_stone.png'
import gardenPathway from '../assets/garden_pathway.png'
import sanctuaryAerial from '../assets/sanctuary_aerial.png'
import mirrorWallBg from '../assets/mirror_wall_bg.png'
import handsLogo from '../assets/hands_logo.png'

export default function HomePage() {
  const { t } = useI18n()
  const { events: cmsEvents } = usePublishedEvents()
  const { mediaMap } = useSiteMediaMap()

  const heroBg = mediaMap.home_hero?.image_url || heroGate
  const prog1Img = mediaMap.home_prog_1?.image_url || zenStone
  const prog2Img = mediaMap.home_prog_2?.image_url || gardenPathway
  const sanctuaryImg = mediaMap.home_sanctuary?.image_url || sanctuaryAerial
  const mirrorBg = mediaMap.home_mirror_wall?.image_url || mirrorWallBg

  const defaultUpcomingEvents = [
    {
      month: t('home.events.event1Month'),
      day: t('home.events.event1Day'),
      weekday: t('home.events.event1Weekday'),
      title: t('home.events.event1Title'),
      desc: t('home.events.event1Desc'),
      borderTop: true,
    },
    {
      month: t('home.events.event2Month'),
      day: t('home.events.event2Day'),
      weekday: t('home.events.event2Weekday'),
      title: t('home.events.event2Title'),
      desc: t('home.events.event2Desc'),
      borderTop: false,
    },
    {
      month: t('home.events.event3Month'),
      day: t('home.events.event3Day'),
      weekday: t('home.events.event3Weekday'),
      title: t('home.events.event3Title'),
      desc: t('home.events.event3Desc'),
      borderTop: false,
    },
  ]

  const upcomingEvents =
    cmsEvents.length > 0
      ? cmsEvents.map((ev, index) => {
          const parsed = new Date(`${ev.event_date}T00:00:00`)
          return {
            month: parsed.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
            day: String(parsed.getDate()),
            weekday: parsed.toLocaleDateString('en-US', { weekday: 'short' }),
            title: ev.title,
            desc: [ev.description, ev.time_range].filter(Boolean).join(' '),
            borderTop: index === 0,
          }
        })
      : defaultUpcomingEvents

  return (
    <>
      {/* 1. Hero Section */}
      <section 
        className="relative flex min-h-[90vh] items-center justify-center bg-sage-950 overflow-hidden py-24"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay to ensure text contrast */}
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center text-cream-50 flex flex-col items-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white mb-2">
            {t('home.heroTitle')}
          </h1>
          <p className="font-serif text-2xl md:text-4xl text-cream-100 font-medium tracking-wide mb-8">
            {t('home.heroSubtitle')}
          </p>
          
          <p className="max-w-2xl text-sm md:text-base leading-relaxed text-cream-200/90 mb-10 text-balance font-medium">
            {t('home.heroDescription')}
          </p>
          
          <Link
            to="/connect"
            className="bg-gold-500 border border-gold-600 hover:bg-gold-600 hover:border-gold-700 text-white font-bold tracking-widest text-xs uppercase px-8 py-3.5 transition-all shadow-md rounded-[2px]"
          >
            {t('home.heroCta')}
          </Link>
        </div>
      </section>

      {/* 2. Upcoming Events Section */}
      <section className="bg-cream-50 py-24 border-b border-cream-200/50">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-serif text-4xl font-bold text-sage-900 mb-16 tracking-wide">
            {t('home.upcomingEventsTitle')}
          </h2>
          
          <div className="flex flex-col">
            {upcomingEvents.map((event) => (
              <div
                key={`${event.month}-${event.day}-${event.title}`}
                className={`flex flex-col sm:flex-row items-start sm:items-center py-8 ${
                  event.borderTop ? 'border-t ' : ''
                }border-b border-cream-300/70 gap-6 sm:gap-0`}
              >
                <div className="flex flex-col items-center justify-center text-center w-24 shrink-0 sm:border-e border-cream-300/70 sm:pe-6">
                  <span className="text-[10px] uppercase tracking-widest text-gold-600 font-bold">
                    {event.month}
                  </span>
                  <span className="text-4xl font-serif font-bold text-sage-900 mt-1">
                    {event.day}
                  </span>
                  <span className="text-xs text-sage-500 font-semibold uppercase tracking-wider mt-1">
                    {event.weekday}
                  </span>
                </div>
                <div className="flex-1 sm:ps-10">
                  <h3 className="font-serif text-lg font-bold text-sage-900 hover:text-gold-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs text-sage-600 font-medium mt-1 leading-relaxed">
                    {event.desc}
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    to="/connect"
                    className="inline-block border border-sage-300 hover:border-gold-500 hover:text-gold-600 text-sage-700 text-[10px] font-bold tracking-widest uppercase px-6 py-2 rounded-[2px] transition-all bg-white"
                  >
                    {t('home.inquire')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Latest Programmes Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex flex-col items-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-sage-900 tracking-wide text-center">
              {t('home.latestProgrammesTitle')}
            </h2>
            <div className="mt-4 h-[1px] w-24 bg-gold-400" />
          </div>
          
          <div className="grid gap-16 md:grid-cols-2">
            {/* Programme 1 */}
            <div className="flex flex-col items-center text-center">
              <img
                src={prog1Img}
                alt={t('home.prog1Title')}
                className="w-full aspect-[16/10] object-cover rounded-sm shadow-sm"
              />
              <h3 className="font-serif text-2xl font-bold text-sage-900 mt-6 tracking-wide">
                {t('home.prog1Title')}
              </h3>
              
              <div className="my-4 flex items-center justify-center">
                <img
                  src={handsLogo}
                  alt="Hands Logo Icon"
                  className="h-8 w-8 object-contain opacity-80"
                />
              </div>
              
              <p className="max-w-md text-xs leading-relaxed text-sage-600 font-medium">
                {t('home.prog1Desc')}
              </p>
            </div>

            {/* Programme 2 */}
            <div className="flex flex-col items-center text-center">
              <img
                src={prog2Img}
                alt={t('home.prog2Title')}
                className="w-full aspect-[16/10] object-cover rounded-sm shadow-sm"
              />
              <h3 className="font-serif text-2xl font-bold text-sage-900 mt-6 tracking-wide">
                {t('home.prog2Title')}
              </h3>
              
              <div className="my-4 flex items-center justify-center">
                <img
                  src={handsLogo}
                  alt="Hands Logo Icon"
                  className="h-8 w-8 object-contain opacity-80"
                />
              </div>
              
              <p className="max-w-md text-xs leading-relaxed text-sage-600 font-medium">
                {t('home.prog2Desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Sanctuary Section */}
      <section className="bg-cream-50 py-24 border-t border-b border-cream-200/50">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            {/* Contact details / text info */}
            <div className="lg:col-span-6">
              <h2 className="font-serif text-4xl font-bold text-sage-900 tracking-wide mb-6">
                {t('home.sanctuaryTitle')}
              </h2>
              
              <p className="text-sm md:text-base leading-relaxed text-sage-700 font-medium mb-8">
                {t('home.sanctuaryDesc')}
              </p>
              
              <ul className="flex flex-col gap-4 text-xs font-semibold text-sage-600">
                <li className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{t('home.sanctuaryAddress')}</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-gold-500 shrink-0" />
                  <span>{t('home.sanctuaryPhone')}</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-gold-500 shrink-0" />
                  <a href="mailto:info@vishvaniketan.org" className="hover:text-gold-600 transition-colors">
                    info@vishvaniketan.org
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Aerial image with feather-fade vignette effect */}
            <div className="lg:col-span-6 bg-cream-50 p-2 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden max-w-md w-full shadow-sm">
                <img
                  src={sanctuaryImg}
                  alt="Our Sanctuary Aerial View"
                  className="w-full aspect-[4/3] object-cover"
                />
                {/* Embedded gradient matching the cream-50 color to mask the edges into a soft vignette */}
                <div 
                  className="absolute inset-0 pointer-events-none" 
                  style={{
                    backgroundImage: 'radial-gradient(circle, transparent 40%, #fdfcfa 95%)'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. The Mirror Wall Section */}
      <section
        className="relative bg-sage-950 py-28 overflow-hidden"
        style={{
          backgroundImage: `url(${mirrorBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Soft dark filter overlay */}
        <div className="absolute inset-0 bg-black/65 pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 flex flex-col items-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-wide text-center">
            {t('home.mirrorWallTitle')}
          </h2>
          <p className="font-serif text-lg md:text-xl text-gold-400 italic font-medium tracking-wide mt-2 text-center">
            {t('home.mirrorWallSubtitle')}
          </p>
          
          <div className="my-6 flex justify-center">
            <img 
              src={handsLogo} 
              alt="Hands Logo Gold" 
              className="h-9 w-9 object-contain brightness-0 invert opacity-90"
            />
          </div>
          
          {/* Testimonial cards grid */}
          <div className="grid gap-8 md:grid-cols-3 w-full mt-12">
            {/* Card 1 */}
            <div className="flex flex-col justify-between bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-sm min-h-[220px] transition-all hover:bg-black/50">
              <p className="text-xs leading-relaxed text-cream-100 font-medium">
                {t('home.testimonial1Quote')}
              </p>
              <p className="text-[10px] tracking-wider text-gold-400 font-bold uppercase mt-6 text-end">
                {t('home.testimonial1Author')}
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col justify-between bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-sm min-h-[220px] transition-all hover:bg-black/50">
              <p className="text-xs leading-relaxed text-cream-100 font-medium">
                {t('home.testimonial2Quote')}
              </p>
              <p className="text-[10px] tracking-wider text-gold-400 font-bold uppercase mt-6 text-end">
                {t('home.testimonial2Author')}
              </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col justify-between bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-sm min-h-[220px] transition-all hover:bg-black/50">
              <p className="text-xs leading-relaxed text-cream-100 font-medium">
                {t('home.testimonial3Quote')}
              </p>
              <p className="text-[10px] tracking-wider text-gold-400 font-bold uppercase mt-6 text-end">
                {t('home.testimonial3Author')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
