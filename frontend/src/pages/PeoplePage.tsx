import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { people } from '../data/content'

export default function PeoplePage() {
  return (
    <>
      <PageHero
        title="Our People"
        subtitle="The leadership, guides, and volunteers who bring Vishva Niketan's vision to life."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label="Community"
            title="Those Who Serve"
            description="Vishva Niketan is sustained by dedicated individuals committed to peace, mindfulness, and service."
          />

          <div className="grid gap-8 md:grid-cols-3">
            {people.map((person) => (
              <div
                key={person.name}
                className="overflow-hidden rounded-2xl border border-sage-100 bg-white shadow-sm"
              >
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-sage-100 to-sage-200">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-sage-700 font-serif text-3xl font-semibold text-cream-50">
                    {person.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                </div>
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
