import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'

export default function FounderPage() {
  return (
    <>
      <PageHero
        title="Founder Dr A T Ariyaratne"
        subtitle="Visionary leader of the Sarvodaya Shramadana Movement and Vishva Niketan International Peace Centre."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
                alt="Dr A T Ariyaratne"
                className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg"
              />
            </div>
            <div>
              <SectionHeading
                label="Founder"
                title="A Life Dedicated to Peace"
                align="left"
              />
              <div className="space-y-4 leading-relaxed text-sage-600">
                <p>
                  Dr A T Ariyaratne is the founder of the Sarvodaya Shramadana Movement —
                  Sri Lanka&apos;s largest people&apos;s organisation — and the visionary
                  behind Vishva Niketan International Peace Centre. His contributions to peace,
                  development, and spiritual awakening have been recognised in multiple countries
                  around the world.
                </p>
                <p>
                  Beginning in 1958 with a single village, the Sarvodaya Movement grew to
                  encompass over 15,000 villages across Sri Lanka. Dr Ariyaratne&apos;s philosophy
                  draws from Buddhist and Gandhian thought, emphasising nonviolent social
                  transformation through community participation and self-reliance.
                </p>
                <p>
                  In 1968, a proposal to President William Gopallawa to commemorate the great
                  work of Mahatma Gandhi led to the establishment of Vishva Niketan — a centre
                  dedicated to spiritual pursuits closely related to social development.
                </p>
                <p>
                  Dr Ariyaratne continues to provide ideological and inspirational leadership
                  to the organisation, while the day-to-day operations are carried forward by a
                  new generation receptive to modern forms of management compatible with
                  Sarvodaya&apos;s vision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
