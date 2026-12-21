import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { timeline } from '../data/content'

export default function HistoryPage() {
  return (
    <>
      <PageHero
        title="Our History"
        subtitle="From a vision of Gandhi commemoration to an international centre for peace and mindfulness."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label="Timeline"
            title="The Journey of Vishva Niketan"
            description="A story rooted in the Sarvodaya Movement's commitment to awakening all people."
          />

          <div className="relative mx-auto max-w-3xl">
            <div className="absolute top-0 left-8 h-full w-0.5 bg-sage-200 md:left-1/2 md:-translate-x-px" />
            {timeline.map((event, index) => (
              <div
                key={event.year}
                className={`relative mb-12 flex items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden flex-1 md:block" />
                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-sage-700 font-serif text-sm font-bold text-cream-50 shadow-md">
                  {event.year}
                </div>
                <div className="flex-1 rounded-2xl border border-sage-100 bg-white p-6 shadow-sm">
                  <h3 className="mb-2 font-serif text-xl font-semibold text-sage-900">
                    {event.title}
                  </h3>
                  <p className="leading-relaxed text-sage-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl rounded-2xl bg-sage-50 p-8">
            <h3 className="mb-4 font-serif text-2xl font-semibold text-sage-900">
              Connected to Sarvodaya
            </h3>
            <p className="leading-relaxed text-sage-600">
              Vishva Niketan was established close to Sarvodaya Headquarters in Moratuwa. It
              was meant to give a spiritual impetus to those working with Sarvodaya — providing
              a serene natural atmosphere where they could learn meditation, participate in
              sessions, and renew their spiritual energy for day-to-day work in community
              development.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
