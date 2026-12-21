import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface PageHeroProps {
  title: string
  subtitle?: string
  image?: string
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[40vh] items-center overflow-hidden bg-sage-800">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: image
            ? `url(${image})`
            : 'linear-gradient(135deg, #384131 0%, #2f362a 50%, #181c14 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-sage-950/80 via-sage-900/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-20">
        <h1 className="max-w-3xl font-serif text-4xl font-semibold text-cream-50 md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sage-200 md:text-xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}

interface HeroProps {
  title: string
  subtitle: string
  ctaPrimary?: { label: string; to: string }
  ctaSecondary?: { label: string; to: string }
}

export function HomeHero({ title, subtitle, ctaPrimary, ctaSecondary }: HeroProps) {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-sage-950/70 via-sage-900/50 to-sage-950/80" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 text-center">
        <p className="mb-4 text-sm font-medium tracking-[0.25em] text-gold-400 uppercase">
          Universal Abode of Peace
        </p>
        <h1 className="mx-auto max-w-4xl font-serif text-5xl font-semibold text-cream-50 md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage-200 md:text-xl">
          {subtitle}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {ctaPrimary && (
            <Link
              to={ctaPrimary.to}
              className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-3.5 text-sm font-semibold text-sage-950 transition-all hover:bg-gold-500 hover:shadow-lg"
            >
              {ctaPrimary.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          {ctaSecondary && (
            <Link
              to={ctaSecondary.to}
              className="inline-flex items-center gap-2 rounded-full border-2 border-cream-200/40 px-8 py-3.5 text-sm font-semibold text-cream-50 transition-all hover:border-cream-50 hover:bg-white/10"
            >
              {ctaSecondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
