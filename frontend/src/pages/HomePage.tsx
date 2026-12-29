import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { usePublishedEvents, useSiteMediaMap } from '../hooks/useCmsData'
import ScrollEntranceHero, {
  type JourneyKeyframe,
  type LandingCtaCard,
} from '../components/ui/ScrollEntranceHero'

// Assets imports (fallbacks when site_media slots are unset)
import heroGatePortal from '../assets/hero_gate_portal.webp'
import frame2Portal from '../assets/frame_2_portal.webp'
import frame3Portal from '../assets/frame_3_portal.webp'
import frame4Hall from '../assets/frame_4.webp'
import zenStone from '../assets/zen_stone.png'
import gardenPathway from '../assets/garden_pathway.png'
import sanctuaryAerial from '../assets/sanctuary_aerial.png'
import mirrorWallBg from '../assets/mirror_wall_bg.png'
import handsLogo from '../assets/hands_logo.png'

export default function HomePage() {
  const { t } = useI18n()
  const { events: cmsEvents } = usePublishedEvents()
  const { mediaMap } = useSiteMediaMap()

  const journeyKeyframes = useMemo<readonly JourneyKeyframe[]>(
    () => [
      {
        // Frame 4 (z-index: 1): Inner Courtyard Garden visible through Frame 3's rear & side openings (65% -> 100%)
        id: 'frame-4-inner-courtyard',
        src: frame4Hall,
        zIndex: 1,
        role: 'sequence',
        start: 0.65,
        end: 1.0,
        scaleFrom: 1.0,
        scaleTo: 1.12,
        preloadAt: 0.45,
        objectPosition: 'center center',
        transformOrigin: 'center center',
      },
      {
        // Frame 3 (z-index: 2): Meditation Hall with transparent rear opening (Act 2 glide 30% -> 65%, Act 3 zoom 65% -> 92%)
        // Zero premature fade: holds opacity 1 across 65% -> 92%, hides cleanly at 92% once columns clear the viewport.
        id: 'frame-3-meditation-hall',
        src: frame3Portal,
        zIndex: 2,
        role: 'sequence',
        start: 0.3,
        end: 0.65,
        scaleFrom: 1.0,
        scaleTo: 1.18,
        phase2End: 0.92,
        phase2ScaleTo: 10.5,
        phase2Exponential: true,
        hideAt: 0.92,
        objectPosition: '50% 50%',
        transformOrigin: '50% 50%',
        overlay: {
          eyebrow: t('home.frame3Eyebrow'),
          text: t('home.frame3Caption'),
          enterStart: 0.72,
          enterEnd: 0.755,
          exitStart: 0.845,
          exitEnd: 0.88,
        },
      },
      {
        // Frame 2 (z-index: 3): Garden Pathway with transparent pavilion opening (Act 1 glide 0% -> 30%, Act 2 zoom 30% -> 65%)
        id: 'frame-2-stillness-path',
        src: frame2Portal,
        zIndex: 3,
        role: 'backdrop',
        start: 0.0,
        end: 0.3,
        scaleFrom: 1.0,
        scaleTo: 1.18,
        phase2End: 0.65,
        phase2ScaleTo: 11.5,
        phase2Exponential: true,
        fadeOutStart: 0.63,
        fadeOutEnd: 0.65,
        objectPosition: '50% 41%',
        transformOrigin: '50% 41%',
        priority: true,
        overlay: {
          eyebrow: t('home.frame2Eyebrow'),
          text: t('home.frame2Caption'),
          enterStart: 0.38,
          enterEnd: 0.415,
          exitStart: 0.485,
          exitEnd: 0.52,
        },
      },
      {
        // Frame 1 (z-index: 4): Outer Entrance Gate with transparent archway sweeping past viewport (Act 1: 0% -> 30%)
        id: 'frame-1-gate-portal',
        src: heroGatePortal,
        zIndex: 4,
        role: 'portal',
        start: 0.0,
        end: 0.3,
        scaleFrom: 1.0,
        scaleTo: 11.0,
        scaleExponential: true,
        fadeOutStart: 0.28,
        fadeOutEnd: 0.3,
        objectPosition: '50% 50%',
        transformOrigin: '50% 50%',
        priority: true,
      },
    ],
    [t],
  )

  const landingCtas = useMemo<readonly LandingCtaCard[]>(
    () => [
      {
        id: 'join-retreat',
        label: t('home.landingCtaRetreat'),
        subtitle: t('home.landingCtaRetreatDesc'),
        to: '/connect',
        icon: 'retreat',
      },
      {
        id: 'explore-programs',
        label: t('home.landingCtaPrograms'),
        subtitle: t('home.landingCtaProgramsDesc'),
        to: '/programmes',
        icon: 'programs',
      },
      {
        id: 'visit-us',
        label: t('home.landingCtaVisit'),
        subtitle: t('home.landingCtaVisitDesc'),
        to: '/centre',
        icon: 'visit',
      },
    ],
    [t],
  )

  const customHeroBg = mediaMap.home_hero?.image_url ?? null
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
      {/* 1. 4-Frame 2.5D Portal Parallax Scroll Walking Sequence (0% -> 100%) */}
      <ScrollEntranceHero
        keyframes={journeyKeyframes}
        scrollContainerHeight="250vh"
        customHeroImage={customHeroBg}
        title={t('home.heroTitle')}
        subtitle={t('home.heroSubtitle')}
        description={t('home.heroDescription')}
        ctaLabel={t('home.heroCta')}
        ctaTo="/connect"
        scrollCueLabel={t('home.heroScrollCue')}
        landingEyebrow={t('home.landingEyebrow')}
        landingHeading={t('home.landingHeading')}
        landingCtas={landingCtas}
      />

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
