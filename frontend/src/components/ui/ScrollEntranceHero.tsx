import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, ChevronDown, Compass, MapPin } from 'lucide-react'

export interface KeyframeOverlay {
  /** Small uppercase eyebrow label */
  eyebrow: string
  /** Concise reflective line */
  text: string
  /** Fade-in start in normalized total journey progress [0..1] */
  enterStart: number
  /** Fade-in end in normalized total journey progress [0..1] */
  enterEnd: number
  /** Fade-out start in normalized total journey progress [0..1] */
  exitStart: number
  /** Fade-out end in normalized total journey progress [0..1] */
  exitEnd: number
}

export interface LandingCtaCard {
  /** Stable key */
  id: string
  /** Primary card title (e.g. "Join a Retreat") */
  label: string
  /** Concise 1-line subtitle */
  subtitle?: string
  /** Route destination */
  to: string
  /** Visual accent icon */
  icon: 'retreat' | 'programs' | 'visit'
}

export interface JourneyKeyframe {
  /** Unique identifier (e.g. 'frame-1-gate', 'frame-2-path', 'frame-3-hall', 'frame-4-courtyard') */
  id: string
  /** Image asset for this layer */
  src: string
  /** Layer stacking order inside the sticky stage (higher = closer to viewer) */
  zIndex: number
  /** Semantic role for static reduced-motion composite */
  role: 'portal' | 'backdrop' | 'sequence'
  /** Primary scale range start in normalized total scroll progress [0..1] */
  start: number
  /** Primary scale range end in normalized total scroll progress [0..1] */
  end: number
  /** Starting scale at `start` */
  scaleFrom: number
  /** Target scale at `end` */
  scaleTo: number
  /** Optional perspective acceleration exponent for primary scale phase (default 1) */
  scalePower?: number
  /** When true, uses exponential zoom `scaleFrom * Math.pow(scaleTo / scaleFrom, t1)` for constant 3D walking speed */
  scaleExponential?: boolean
  /** Optional secondary push/glide phase after `end` */
  phase2End?: number
  phase2ScaleTo?: number
  phase2Power?: number
  /** When true, uses exponential zoom `scaleTo * Math.pow(phase2ScaleTo / scaleTo, t2)` for constant 3D walking speed */
  phase2Exponential?: boolean
  /** Progress threshold at which an off-stage background layer becomes visible behind its foreground */
  revealAt?: number
  /** Progress threshold at which a foreground portal hides immediately once its cutout clears the viewport */
  hideAt?: number
  /** Optional fade-in window [fadeInStart, fadeInEnd] */
  fadeInStart?: number
  fadeInEnd?: number
  /** Fade-out window [fadeOutStart, fadeOutEnd] — layer sets visibility: hidden once >= fadeOutEnd */
  fadeOutStart?: number
  fadeOutEnd?: number
  /** Scroll progress threshold to guarantee async preload (all layers also preload asynchronously on mount) */
  preloadAt?: number
  /** CSS object-position (default 'center center') */
  objectPosition?: string
  /** CSS transform-origin (default 'center center') */
  transformOrigin?: string
  /** High fetchPriority for initial above-the-fold layers */
  priority?: boolean
  /** Optional narrative overlay displayed during this layer's window */
  overlay?: KeyframeOverlay
}

export interface ScrollEntranceHeroProps {
  /** Ordered layers for the 2.5D Portal Parallax journey */
  keyframes: readonly JourneyKeyframe[]
  /** Outer scroll container height CSS value (default '250vh') */
  scrollContainerHeight?: string
  /** Optional CMS override from site_media.home_hero — renders static full-bleed hero when set */
  customHeroImage?: string | null
  title: string
  subtitle: string
  description: string
  ctaLabel: string
  ctaTo?: string
  scrollCueLabel: string
  /** Final landing CTA cards fading in during the closing 90% -> 100% range */
  landingCtas?: readonly LandingCtaCard[]
  /** Optional eyebrow heading displayed above the final landing CTA cards */
  landingEyebrow?: string
  /** Optional main heading displayed above the final landing CTA cards */
  landingHeading?: string
}

const EMPTY_KEYFRAMES: readonly JourneyKeyframe[] = []
const EMPTY_LANDING_CTAS: readonly LandingCtaCard[] = []
const LERP_DAMPING = 0.1
const LERP_EPSILON = 0.0003

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value
}

function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value
}

function rangeProgress(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0
  return clamp01((progress - start) / (end - start))
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t)
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

function preloadImageAsync(url: string) {
  const img = new Image()
  img.decoding = 'async'
  img.src = url
  if (typeof img.decode === 'function') {
    void img.decode().catch(() => {})
  }
}

function renderLandingIcon(icon: LandingCtaCard['icon']) {
  switch (icon) {
    case 'retreat':
      return <Calendar className="h-4 w-4 text-gold-400 transition-transform duration-300 group-hover:scale-110" />
    case 'programs':
      return <Compass className="h-4 w-4 text-gold-400 transition-transform duration-300 group-hover:scale-110" />
    case 'visit':
      return <MapPin className="h-4 w-4 text-gold-400 transition-transform duration-300 group-hover:scale-110" />
  }
}

export default function ScrollEntranceHero({
  keyframes = EMPTY_KEYFRAMES,
  scrollContainerHeight = '250vh',
  customHeroImage,
  title,
  subtitle,
  description,
  ctaLabel,
  ctaTo = '/connect',
  scrollCueLabel,
  landingCtas = EMPTY_LANDING_CTAS,
  landingEyebrow,
  landingHeading,
}: ScrollEntranceHeroProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const hasCustomCmsHero = Boolean(customHeroImage)
  const safeKeyframes = Array.isArray(keyframes) ? keyframes : EMPTY_KEYFRAMES
  const safeLandingCtas = Array.isArray(landingCtas) ? landingCtas : EMPTY_LANDING_CTAS

  // DOM refs mutated directly inside requestAnimationFrame — zero React re-renders on scroll
  const trackRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([])
  const preloadedIdsRef = useRef<Set<string>>(new Set())
  const scrimRef = useRef<HTMLDivElement>(null)
  const heroCopyRef = useRef<HTMLDivElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)
  const landingScrimRef = useRef<HTMLDivElement>(null)
  const landingCtaRef = useRef<HTMLDivElement>(null)

  // Normalized journey span across configured layers (1.0 for the full 4-frame 0% -> 100% sequence)
  const activeSpan = safeKeyframes.reduce(
    (max, frame) => Math.max(max, frame.phase2End ?? frame.end),
    1.0,
  )
  const overlayZIndex =
    safeKeyframes.reduce((max, frame) => Math.max(max, frame.zIndex), 4) + 1

  // Preload all layers asynchronously on mount so transitions stay decode-jank-free on mobile
  useEffect(() => {
    if (prefersReducedMotion || hasCustomCmsHero || safeKeyframes.length === 0) return

    const priorityFrames = safeKeyframes.filter((frame) => frame.priority)
    const deferredFrames = safeKeyframes.filter((frame) => !frame.priority)

    for (const frame of priorityFrames) {
      if (!preloadedIdsRef.current.has(frame.id)) {
        preloadedIdsRef.current.add(frame.id)
        preloadImageAsync(frame.src)
      }
    }

    const rafId = window.requestAnimationFrame(() => {
      for (const frame of deferredFrames) {
        if (!preloadedIdsRef.current.has(frame.id)) {
          preloadedIdsRef.current.add(frame.id)
          preloadImageAsync(frame.src)
        }
      }
    })

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion, hasCustomCmsHero, safeKeyframes])

  useEffect(() => {
    if (prefersReducedMotion || hasCustomCmsHero || safeKeyframes.length === 0) return

    let rafId = 0
    let lastTickTime = 0
    let disposed = false

    let targetProgress = 0
    let currentProgress = 0
    let lastAppliedProgress = -1

    const applyJourneyProgress = (p: number, force = false) => {
      if (!force && Math.abs(p - lastAppliedProgress) < 0.0001) {
        return
      }
      lastAppliedProgress = p

      // 1) Update each 2.5D visual layer (scale3d, opacity, visibility)
      for (let i = 0; i < safeKeyframes.length; i++) {
        const frame = safeKeyframes[i]

        if (
          frame.preloadAt !== undefined &&
          p >= frame.preloadAt &&
          !preloadedIdsRef.current.has(frame.id)
        ) {
          preloadedIdsRef.current.add(frame.id)
          preloadImageAsync(frame.src)
        }

        const el = layerRefs.current[i]
        if (!el) continue

        const t1 = rangeProgress(p, frame.start, frame.end)
        let scale: number
        if (frame.scaleExponential) {
          scale = frame.scaleFrom * Math.pow(frame.scaleTo / frame.scaleFrom, t1)
        } else {
          const power1 = frame.scalePower ?? 1
          scale = frame.scaleFrom + (frame.scaleTo - frame.scaleFrom) * Math.pow(t1, power1)
        }

        if (
          frame.phase2End !== undefined &&
          frame.phase2ScaleTo !== undefined &&
          p > frame.end
        ) {
          const t2 = rangeProgress(p, frame.end, frame.phase2End)
          if (frame.phase2Exponential) {
            scale = frame.scaleTo * Math.pow(frame.phase2ScaleTo / frame.scaleTo, t2)
          } else {
            const power2 = frame.phase2Power ?? 1
            scale = frame.scaleTo + (frame.phase2ScaleTo - frame.scaleTo) * Math.pow(t2, power2)
          }
        }

        let opacity = 1
        let visible = true

        // Hide off-stage background layers until their reveal threshold
        if (frame.revealAt !== undefined && p < frame.revealAt) {
          opacity = 0
          visible = false
        }

        // Hide foreground portal immediately once its transparent cutout has completely cleared the viewport
        if (visible && frame.hideAt !== undefined && p >= frame.hideAt) {
          opacity = 0
          visible = false
        }

        // Optional fade-in window
        if (visible && frame.fadeInStart !== undefined && frame.fadeInEnd !== undefined) {
          if (p <= frame.fadeInStart) {
            opacity = 0
            visible = false
          } else if (p < frame.fadeInEnd) {
            opacity = smoothstep(rangeProgress(p, frame.fadeInStart, frame.fadeInEnd))
          }
        }

        // Tail fade-out window after edges have cleared the screen, then visibility: hidden
        if (visible && frame.fadeOutStart !== undefined && frame.fadeOutEnd !== undefined) {
          if (p >= frame.fadeOutEnd) {
            opacity = 0
            visible = false
          } else if (p > frame.fadeOutStart) {
            const fadeOutT = smoothstep(rangeProgress(p, frame.fadeOutStart, frame.fadeOutEnd))
            opacity = Math.min(opacity, 1 - fadeOutT)
            if (opacity <= 0.001) {
              opacity = 0
              visible = false
            }
          }
        }

        el.style.visibility = visible ? 'visible' : 'hidden'
        el.style.opacity = opacity.toFixed(3)
        if (visible) {
          el.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`
        }

        // 2) Update optional narrative overlay attached to this layer
        const overlay = frame.overlay
        const overlayEl = overlayRefs.current[i]
        if (overlay && overlayEl) {
          if (p <= overlay.enterStart || p >= overlay.exitEnd) {
            overlayEl.style.opacity = '0'
            overlayEl.style.visibility = 'hidden'
          } else {
            const enterT = smoothstep(rangeProgress(p, overlay.enterStart, overlay.enterEnd))
            const exitT = smoothstep(rangeProgress(p, overlay.exitStart, overlay.exitEnd))
            const overlayOpacity = enterT * (1 - exitT)
            const overlayY = (1 - enterT) * 14 - exitT * 22

            overlayEl.style.visibility = overlayOpacity > 0.001 ? 'visible' : 'hidden'
            overlayEl.style.opacity = overlayOpacity.toFixed(3)
            overlayEl.style.transform = `translate3d(0, ${overlayY.toFixed(2)}px, 0)`
          }
        }
      }

      // 3) Act 1 Opening Hero Text, CTA, Contrast Scrim & Scroll Cue (0% -> 12%, faded out by 15%)
      const cueExit = smoothstep(rangeProgress(p, 0.0, 0.09))
      if (scrollCueRef.current) {
        const cueOpacity = 1 - cueExit
        scrollCueRef.current.style.visibility = cueOpacity > 0.001 ? 'visible' : 'hidden'
        scrollCueRef.current.style.opacity = cueOpacity.toFixed(3)
        scrollCueRef.current.style.transform = `translate3d(0, ${(-cueExit * 14).toFixed(2)}px, 0)`
      }

      const heroExit = smoothstep(rangeProgress(p, 0.04, 0.15))
      if (heroCopyRef.current) {
        const heroOpacity = 1 - heroExit
        heroCopyRef.current.style.visibility = heroOpacity > 0.001 ? 'visible' : 'hidden'
        heroCopyRef.current.style.opacity = heroOpacity.toFixed(3)
        heroCopyRef.current.style.transform = `translate3d(0, ${(-heroExit * 30).toFixed(2)}px, 0)`
        heroCopyRef.current.style.pointerEvents = p > 0.12 ? 'none' : 'auto'
      }

      if (scrimRef.current) {
        const scrimOpacity = 1 - heroExit
        scrimRef.current.style.visibility = scrimOpacity > 0.001 ? 'visible' : 'hidden'
        scrimRef.current.style.opacity = scrimOpacity.toFixed(3)
      }

      // 4) Final Courtyard Landing Scrim (opacity 0 -> 0.35) & Arrival Overlay (90% -> 100%)
      if (safeLandingCtas.length > 0 || landingHeading) {
        const landingEnter = smoothstep(rangeProgress(p, 0.9, 0.97))
        const landingVisible = landingEnter > 0.001

        if (landingScrimRef.current) {
          landingScrimRef.current.style.visibility = landingVisible ? 'visible' : 'hidden'
          landingScrimRef.current.style.opacity = (landingEnter * 0.35).toFixed(3)
        }

        if (landingCtaRef.current) {
          const landingY = (1 - landingEnter) * 20
          landingCtaRef.current.style.visibility = landingVisible ? 'visible' : 'hidden'
          landingCtaRef.current.style.opacity = landingEnter.toFixed(3)
          landingCtaRef.current.style.transform = `translate3d(0, ${landingY.toFixed(2)}px, 0)`
          landingCtaRef.current.style.pointerEvents = p >= 0.91 ? 'auto' : 'none'
        }
      }
    }

    const computeJourneyProgress = (): number => {
      const track = trackRef.current
      const stage = stageRef.current
      if (!track || !stage) return 0

      const rect = track.getBoundingClientRect()
      const scrollableDistance = Math.max(1, track.offsetHeight - stage.offsetHeight)
      const localScrollRatio = clamp01(-rect.top / scrollableDistance)
      return localScrollRatio * activeSpan
    }

    const tick = (now: number) => {
      rafId = 0
      if (disposed) return

      // Frame-rate normalized lerp smoothing (0.1 at 60fps); stops automatically when settled
      const dt = lastTickTime > 0 ? clamp(now - lastTickTime, 4, 48) : 16.667
      lastTickTime = now
      const alpha = 1 - Math.pow(1 - LERP_DAMPING, dt / 16.667)

      const diff = targetProgress - currentProgress
      if (Math.abs(diff) <= LERP_EPSILON) {
        currentProgress = targetProgress
        applyJourneyProgress(currentProgress, true)
        lastTickTime = 0
        return
      }

      currentProgress += diff * alpha
      applyJourneyProgress(currentProgress)
      rafId = window.requestAnimationFrame(tick)
    }

    const handleScroll = () => {
      if (disposed) return
      targetProgress = computeJourneyProgress()
      if (rafId === 0) {
        lastTickTime = 0
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const handleResize = () => {
      if (disposed) return
      targetProgress = computeJourneyProgress()
      currentProgress = targetProgress
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      lastTickTime = 0
      applyJourneyProgress(currentProgress, true)
    }

    // Immediate initial sync (handles first paint and mid-page scroll restoration)
    targetProgress = computeJourneyProgress()
    currentProgress = targetProgress
    applyJourneyProgress(currentProgress, true)

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      disposed = true
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [
    prefersReducedMotion,
    hasCustomCmsHero,
    safeKeyframes,
    safeLandingCtas.length,
    landingHeading,
    activeSpan,
  ])

  const staticCompositeLayers = [...safeKeyframes].sort((a, b) => a.zIndex - b.zIndex)

  // Static fallback for Supabase CMS hero override or prefers-reduced-motion: reduce
  if (hasCustomCmsHero || prefersReducedMotion || safeKeyframes.length === 0) {
    return (
      <section className="relative z-0 flex min-h-[90dvh] items-center justify-center overflow-hidden bg-sage-950 py-24">
        {hasCustomCmsHero && customHeroImage ? (
          <img
            src={customHeroImage}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
          />
        ) : (
          staticCompositeLayers.map((layer) => (
            <img
              key={layer.id}
              src={layer.src}
              alt=""
              aria-hidden="true"
              fetchPriority={layer.priority ? 'high' : undefined}
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
              style={{
                zIndex: layer.zIndex,
                objectPosition: layer.objectPosition ?? 'center center',
              }}
            />
          ))
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-black/60"
          style={{ zIndex: overlayZIndex }}
        />

        <div
          className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center text-cream-50"
          style={{ zIndex: overlayZIndex }}
        >
          <h1 className="mb-2 font-serif text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
            {title}
          </h1>
          <p className="mb-8 font-serif text-2xl font-medium tracking-wide text-cream-100 md:text-4xl">
            {subtitle}
          </p>
          <p className="mb-10 max-w-2xl text-sm font-medium leading-relaxed text-cream-200/90 text-balance md:text-base">
            {description}
          </p>
          <Link
            to={ctaTo}
            className="rounded-[2px] border border-gold-600 bg-gold-500 px-8 py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-md transition-all hover:border-gold-700 hover:bg-gold-600"
          >
            {ctaLabel}
          </Link>

          {safeLandingCtas.length > 0 && (
            <div className="mt-10 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
              {safeLandingCtas.map((card) => (
                <Link
                  key={card.id}
                  to={card.to}
                  className="group flex items-center justify-between rounded-[2px] border border-cream-100/20 bg-sage-950/65 px-5 py-4 text-left backdrop-blur-md transition-colors hover:border-gold-400/70 hover:bg-sage-950/85"
                >
                  <div className="flex items-center gap-3">
                    {renderLandingIcon(card.icon)}
                    <span className="font-serif text-lg font-semibold text-cream-50">
                      {card.label}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gold-400 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    )
  }

  return (
    <section
      ref={trackRef}
      className="relative z-0 -mt-20 bg-sage-950"
      style={{ height: scrollContainerHeight }}
    >
      {/* Pinned 100dvh viewport stage (outer section z-0 keeps sticky Header z-50 strictly above) */}
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-sage-950"
      >
        {/* Layered 2.5D Portal Stack (back to front) */}
        {safeKeyframes.map((frame, index) => {
          const startsVisible = frame.revealAt === undefined && frame.fadeInStart === undefined
          const overscanPct = frame.scaleFrom < 1 ? Math.ceil((1 / frame.scaleFrom) * 100) + 1 : 100
          const offsetPct = (overscanPct - 100) / 2

          return (
            <div
              key={frame.id}
              ref={(node) => {
                layerRefs.current[index] = node
              }}
              aria-hidden="true"
              className="pointer-events-none absolute max-w-none select-none"
              style={{
                zIndex: frame.zIndex,
                top: offsetPct > 0 ? `-${offsetPct}%` : '0',
                left: offsetPct > 0 ? `-${offsetPct}%` : '0',
                width: `${overscanPct}%`,
                height: `${overscanPct}%`,
                opacity: startsVisible ? 1 : 0,
                visibility: startsVisible ? 'visible' : 'hidden',
                transformOrigin: frame.transformOrigin ?? 'center center',
                transform: `scale3d(${frame.scaleFrom}, ${frame.scaleFrom}, 1)`,
                willChange: 'transform, opacity',
              }}
            >
              <img
                src={frame.src}
                alt=""
                aria-hidden="true"
                fetchPriority={frame.priority ? 'high' : 'low'}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
                style={{ objectPosition: frame.objectPosition ?? 'center center' }}
              />
            </div>
          )
        })}

        {/* Act 1 Contrast Scrim behind Hero text (clears with Hero text by 15%) */}
        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/60"
          style={{
            zIndex: overlayZIndex,
            opacity: 1,
            visibility: 'visible',
            willChange: 'opacity',
          }}
        />

        {/* Act 1 Hero Text Overlay (0% -> 12%, fades & drifts upward by 15%) */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 pt-24 pb-20"
          style={{ zIndex: overlayZIndex }}
        >
          <div
            ref={heroCopyRef}
            className="mx-auto flex max-w-5xl flex-col items-center text-center text-cream-50"
            style={{
              opacity: 1,
              visibility: 'visible',
              transform: 'translate3d(0, 0, 0)',
              pointerEvents: 'auto',
              willChange: 'transform, opacity',
            }}
          >
            <h1 className="mb-2 font-serif text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
              {title}
            </h1>
            <p className="mb-8 font-serif text-2xl font-medium tracking-wide text-cream-100 md:text-4xl">
              {subtitle}
            </p>
            <p className="mb-10 max-w-2xl text-sm font-medium leading-relaxed text-cream-200/90 text-balance md:text-base">
              {description}
            </p>
            <Link
              to={ctaTo}
              className="rounded-[2px] border border-gold-600 bg-gold-500 px-8 py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-md transition-all hover:border-gold-700 hover:bg-gold-600"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div
          ref={scrollCueRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-1.5 text-cream-100/90 sm:bottom-8"
          style={{
            zIndex: overlayZIndex,
            opacity: 1,
            visibility: 'visible',
            transform: 'translate3d(0, 0, 0)',
            willChange: 'transform, opacity',
          }}
        >
          <span className="text-[11px] font-semibold tracking-widest uppercase">
            {scrollCueLabel}
          </span>
          <ChevronDown className="vn-scroll-cue-icon h-4 w-4 text-gold-400" />
        </div>

        {/* Per-Act Narrative Overlays (Act 2: 38% -> 52%, Act 3: 72% -> 88%) */}
        {safeKeyframes.map((frame, index) =>
          frame.overlay ? (
            <div
              key={`${frame.id}-overlay`}
              ref={(node) => {
                overlayRefs.current[index] = node
              }}
              className="pointer-events-none absolute inset-x-0 top-[24%] flex justify-center px-4 text-center sm:top-[26%]"
              style={{
                zIndex: overlayZIndex,
                opacity: 0,
                visibility: 'hidden',
                transform: 'translate3d(0, 14px, 0)',
                willChange: 'transform, opacity',
              }}
            >
              <div className="mx-auto max-w-xl rounded-sm border border-cream-100/20 bg-sage-950/50 px-6 py-5 backdrop-blur-sm sm:px-8 sm:py-6">
                <div className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.24em] text-gold-400 uppercase sm:text-[11px]">
                  <span aria-hidden="true" className="h-px w-6 bg-gold-400/75" />
                  <span>{frame.overlay.eyebrow}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-gold-400/75" />
                </div>
                <p className="mt-3 font-serif text-lg font-medium leading-relaxed text-cream-50 text-balance drop-shadow-sm sm:text-2xl">
                  {frame.overlay.text}
                </p>
              </div>
            </div>
          ) : null,
        )}

        {/* Final Courtyard Landing Scrim (opacity 0 -> 0.35) & Centered Arrival Overlay (90% -> 100%) */}
        {(safeLandingCtas.length > 0 || landingHeading) && (
          <>
            <div
              ref={landingScrimRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/90 to-black"
              style={{
                zIndex: overlayZIndex,
                opacity: 0,
                visibility: 'hidden',
                willChange: 'opacity',
              }}
            />

            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 pt-20 pb-8 sm:pt-24 sm:pb-12"
              style={{ zIndex: overlayZIndex }}
            >
              <div
                ref={landingCtaRef}
                className="mx-auto w-full max-w-4xl text-center"
                style={{
                  opacity: 0,
                  visibility: 'hidden',
                  transform: 'translate3d(0, 20px, 0)',
                  pointerEvents: 'none',
                  willChange: 'transform, opacity',
                }}
              >
                {landingEyebrow && (
                  <div className="mb-3 inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.24em] text-gold-400 uppercase sm:mb-4 sm:text-[11px]">
                    <span aria-hidden="true" className="h-px w-6 bg-gold-400/75" />
                    <span>{landingEyebrow}</span>
                    <span aria-hidden="true" className="h-px w-6 bg-gold-400/75" />
                  </div>
                )}

                {landingHeading && (
                  <h2 className="mb-6 font-serif text-3xl font-bold leading-tight tracking-wide text-white drop-shadow-sm sm:mb-8 sm:text-5xl">
                    {landingHeading}
                  </h2>
                )}

                {safeLandingCtas.length > 0 && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                    {safeLandingCtas.map((card) => (
                      <Link
                        key={card.id}
                        to={card.to}
                        className="group flex items-center justify-between rounded-[2px] border border-cream-100/25 bg-sage-950/65 px-5 py-4 text-left shadow-lg backdrop-blur-md transition-all duration-300 hover:border-gold-400/80 hover:bg-sage-950/85 sm:flex-col sm:items-start sm:justify-between sm:p-6"
                      >
                        <div className="flex items-center gap-3 sm:w-full sm:flex-col sm:items-start sm:gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-sage-900/75">
                            {renderLandingIcon(card.icon)}
                          </span>
                          <div>
                            <div className="font-serif text-lg font-semibold tracking-wide text-cream-50 sm:text-xl">
                              {card.label}
                            </div>
                            {card.subtitle && (
                              <p className="mt-0.5 text-xs leading-relaxed text-cream-200/85 sm:mt-1">
                                {card.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-gold-400 transition-transform duration-300 group-hover:translate-x-1 sm:mt-4 sm:self-end" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
