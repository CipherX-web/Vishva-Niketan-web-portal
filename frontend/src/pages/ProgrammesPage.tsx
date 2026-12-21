import { Link } from 'react-router-dom'
import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import ProgrammeCard from '../components/ui/ProgrammeCard'
import { programmes } from '../data/content'

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        title="Programmes"
        subtitle="Paths to peace, mindfulness, and holistic wellbeing for individuals and communities."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label="What We Offer"
            title="Programmes for Every Stage of Life"
            description="From children to corporate leaders, Vishva Niketan offers programmes that nurture inner peace and constructive engagement with the world."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((programme) => (
              <ProgrammeCard key={programme.title} {...programme} />
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-sage-50 p-8 text-center md:p-12">
            <h3 className="mb-3 font-serif text-2xl font-semibold text-sage-900">
              Interested in a Programme?
            </h3>
            <p className="mx-auto mb-6 max-w-xl text-sage-600">
              Individuals and groups from all walks of life are welcome. Contact us to learn
              about upcoming retreats, sessions, and registration details.
            </p>
            <Link
              to="/connect"
              className="inline-block rounded-full bg-sage-700 px-8 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-sage-600"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
