import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { Heart, Globe, HandHeart } from 'lucide-react'

const objectives = [
  {
    icon: Heart,
    title: 'Spiritual Revival',
    description:
      'Promote the learning, teaching, and practicing of the universal teachings of the Buddha in a spirit of loving kindness to all living beings.',
  },
  {
    icon: Globe,
    title: 'Inter-Faith Understanding',
    description:
      'Foster inter-faith, inter-racial, and inter-communal understanding within Sri Lanka and among nations worldwide.',
  },
  {
    icon: HandHeart,
    title: 'Constructive Change',
    description:
      'Awaken people to their inner spirituality so they may return to the world to create constructive, lasting change in their communities.',
  },
]

export default function TrustPage() {
  return (
    <>
      <PageHero
        title="A T Ariyaratne Charitable Trust"
        subtitle="Supporting the ongoing mission of peace, development, and spiritual awakening."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label="The Trust"
            title="Sustaining the Vision"
            description="The A T Ariyaratne Charitable Trust works to ensure the continued operation and growth of Vishva Niketan and its programmes."
          />

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="leading-relaxed text-sage-600">
              The Trust supports Vishva Niketan&apos;s objectives of contributing to the
              spiritual revival of humankind in Sri Lanka and throughout the world. Through
              charitable contributions and community support, the Trust enables programmes that
              serve prisoners, pregnant mothers, school children, youth, healthcare providers,
              and corporate leaders seeking mindfulness and peace.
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
