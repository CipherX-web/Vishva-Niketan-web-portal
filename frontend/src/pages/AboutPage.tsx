import { Link } from 'react-router-dom'
import SectionHeading from '../components/ui/SectionHeading'
import { ArrowRight } from 'lucide-react'
import handsLogo from '../assets/hands_logo.png'

const aboutLinks = [
  {
    title: 'Founder Dr A T Ariyaratne',
    description:
      'Learn about the visionary founder of the Sarvodaya Movement and Vishva Niketan International Peace Centre.',
    path: '/about/founder',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
  },
  {
    title: 'History & Legacy',
    description:
      'From a Gandhi commemoration proposal in 1968 to the inauguration of the centre in 1999.',
    path: '/about/history',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
  },
  {
    title: 'Charitable Trust',
    description:
      'Supporting the ongoing mission of peace, development, and spiritual awakening.',
    path: '/about/trust',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80',
  },
  {
    title: 'People & Guides',
    description:
      'Meet the leadership, guides, and volunteers who sustain the centre\'s vision.',
    path: '/about/people',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80',
  },
]

export default function AboutPage() {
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
            About Us
          </h1>
          <p className="mx-auto max-w-2xl font-serif text-lg md:text-xl text-cream-100/90 leading-relaxed">
            Discover the vision, history, and people behind Vishva Niketan International Peace Centre.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label="Who We Are"
            title="Universal Abode of Peace"
            description="Vishva Niketan is Sarvodaya's spiritual hub — an International Centre for Peace and Mindfulness in Moratuwa, Sri Lanka."
          />

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="leading-relaxed text-sage-600 font-medium text-sm md:text-base">
              The name Vishva Niketan in Sanskrit means &ldquo;Universal Abode&rdquo; and is
              symbolic of the Centre&apos;s desire to include all nations, religions, and
              ethnicities in its vision of world peace. Vishva Niketan has been established in
              the firm belief that enduring peace can only be attained when individuals achieve
              inner peace — cessation of conflict within themselves.
            </p>
            
            {/* Styled Quote Box */}
            <div className="relative my-12 py-8 px-6 bg-cream-100 border-l-4 border-gold-500 rounded-r-lg max-w-2xl mx-auto shadow-sm">
              <p className="font-serif text-lg md:text-xl italic text-sage-800 leading-relaxed text-center font-medium">
                &ldquo;Enduring peace can only be attained when individuals achieve inner peace &mdash; cessation of conflict within themselves.&rdquo;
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
                    Read More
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
