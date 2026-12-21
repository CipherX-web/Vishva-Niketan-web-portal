import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'

// Assets imports
import heroGate from '../assets/hero_gate.png'
import zenStone from '../assets/zen_stone.png'
import gardenPathway from '../assets/garden_pathway.png'
import sanctuaryAerial from '../assets/sanctuary_aerial.png'
import mirrorWallBg from '../assets/mirror_wall_bg.png'
import handsLogo from '../assets/hands_logo.png'

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section 
        className="relative flex min-h-[90vh] items-center justify-center bg-sage-950 overflow-hidden py-24"
        style={{
          backgroundImage: `url(${heroGate})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay to ensure text contrast */}
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center text-cream-50 flex flex-col items-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white mb-2">
            Vishva Niketan
          </h1>
          <p className="font-serif text-2xl md:text-4xl text-cream-100 font-medium tracking-wide mb-8">
            International Peace & Meditation Centre
          </p>
          
          <p className="max-w-2xl text-sm md:text-base leading-relaxed text-cream-200/90 mb-10 text-balance font-medium">
            A Sanctuary in Nature - Vishva Niketan has been &ldquo;Co-evolving as a peaceful sanctuary in nature to awaken our inner spirituality, through which we can co-create peace inside us, and share it with others around us, and in the environment.&rdquo;
          </p>
          
          <Link
            to="/connect"
            className="bg-gold-500 border border-gold-600 hover:bg-gold-600 hover:border-gold-700 text-white font-bold tracking-widest text-xs uppercase px-8 py-3.5 transition-all shadow-md rounded-[2px]"
          >
            Step Into Vishva Niketan
          </Link>
        </div>
      </section>

      {/* 2. Upcoming Events Section */}
      <section className="bg-cream-50 py-24 border-b border-cream-200/50">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-serif text-4xl font-bold text-sage-900 mb-16 tracking-wide">
            Upcoming Events
          </h2>
          
          <div className="flex flex-col">
            {/* Event 1 */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center py-8 border-t border-b border-cream-300/70 gap-6 sm:gap-0">
              <div className="flex flex-col items-center justify-center text-center w-24 shrink-0 sm:border-r border-cream-300/70 sm:pr-6">
                <span className="text-[10px] uppercase tracking-widest text-gold-600 font-bold">MAY</span>
                <span className="text-4xl font-serif font-bold text-sage-900 mt-1">28</span>
                <span className="text-xs text-sage-500 font-semibold uppercase tracking-wider mt-1">Sat</span>
              </div>
              <div className="flex-1 sm:pl-10">
                <h3 className="font-serif text-lg font-bold text-sage-900 hover:text-gold-600 transition-colors">
                  3S Mini Spiritual Retreat for Kids
                </h3>
                <p className="text-xs text-sage-600 font-medium mt-1 leading-relaxed">
                  Monthly, seasonal sanctuary suited for children. 2:00 PM - 5:00 PM.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  to="/connect"
                  className="inline-block border border-sage-300 hover:border-gold-500 hover:text-gold-600 text-sage-700 text-[10px] font-bold tracking-widest uppercase px-6 py-2 rounded-[2px] transition-all bg-white"
                >
                  Inquire
                </Link>
              </div>
            </div>

            {/* Event 2 */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center py-8 border-b border-cream-300/70 gap-6 sm:gap-0">
              <div className="flex flex-col items-center justify-center text-center w-24 shrink-0 sm:border-r border-cream-300/70 sm:pr-6">
                <span className="text-[10px] uppercase tracking-widest text-gold-600 font-bold">JUN</span>
                <span className="text-4xl font-serif font-bold text-sage-900 mt-1">16</span>
                <span className="text-xs text-sage-500 font-semibold uppercase tracking-wider mt-1">Fri</span>
              </div>
              <div className="flex-1 sm:pl-10">
                <h3 className="font-serif text-lg font-bold text-sage-900 hover:text-gold-600 transition-colors">
                  Metta Meditation Programme
                </h3>
                <p className="text-xs text-sage-600 font-medium mt-1 leading-relaxed">
                  Half-day, immersive session focusing on universal loving kindness. 8:00 AM - 1:00 PM.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  to="/connect"
                  className="inline-block border border-sage-300 hover:border-gold-500 hover:text-gold-600 text-sage-700 text-[10px] font-bold tracking-widest uppercase px-6 py-2 rounded-[2px] transition-all bg-white"
                >
                  Inquire
                </Link>
              </div>
            </div>

            {/* Event 3 */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center py-8 border-b border-cream-300/70 gap-6 sm:gap-0">
              <div className="flex flex-col items-center justify-center text-center w-24 shrink-0 sm:border-r border-cream-300/70 sm:pr-6">
                <span className="text-[10px] uppercase tracking-widest text-gold-600 font-bold">JUN</span>
                <span className="text-4xl font-serif font-bold text-sage-900 mt-1">23</span>
                <span className="text-xs text-sage-500 font-semibold uppercase tracking-wider mt-1">Fri</span>
              </div>
              <div className="flex-1 sm:pl-10">
                <h3 className="font-serif text-lg font-bold text-sage-900 hover:text-gold-600 transition-colors">
                  Metta Meditation Programme
                </h3>
                <p className="text-xs text-sage-600 font-medium mt-1 leading-relaxed">
                  Full-day, immersive session focusing on universal loving kindness. 8:00 AM - 4:00 PM.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  to="/connect"
                  className="inline-block border border-sage-300 hover:border-gold-500 hover:text-gold-600 text-sage-700 text-[10px] font-bold tracking-widest uppercase px-6 py-2 rounded-[2px] transition-all bg-white"
                >
                  Inquire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Latest Programmes Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex flex-col items-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-sage-900 tracking-wide text-center">
              Latest Programmes
            </h2>
            <div className="mt-4 h-[1px] w-24 bg-gold-400" />
          </div>
          
          <div className="grid gap-16 md:grid-cols-2">
            {/* Programme 1 */}
            <div className="flex flex-col items-center text-center">
              <img
                src={zenStone}
                alt="3S Mini Spiritual Retreat"
                className="w-full aspect-[16/10] object-cover rounded-sm shadow-sm"
              />
              <h3 className="font-serif text-2xl font-bold text-sage-900 mt-6 tracking-wide">
                3S Mini Spiritual Retreat
              </h3>
              
              <div className="my-4 flex items-center justify-center">
                <img
                  src={handsLogo}
                  alt="Hands Logo Icon"
                  className="h-8 w-8 object-contain opacity-80"
                />
              </div>
              
              <p className="max-w-md text-xs leading-relaxed text-sage-600 font-medium">
                Searching the Self - Serving Society = Saving the Environment. Cultivating mindful awareness and restoring harmony between mind, body, society, and the natural environment.
              </p>
            </div>

            {/* Programme 2 */}
            <div className="flex flex-col items-center text-center">
              <img
                src={gardenPathway}
                alt="Metta Meditation"
                className="w-full aspect-[16/10] object-cover rounded-sm shadow-sm"
              />
              <h3 className="font-serif text-2xl font-bold text-sage-900 mt-6 tracking-wide">
                Metta Meditation
              </h3>
              
              <div className="my-4 flex items-center justify-center">
                <img
                  src={handsLogo}
                  alt="Hands Logo Icon"
                  className="h-8 w-8 object-contain opacity-80"
                />
              </div>
              
              <p className="max-w-md text-xs leading-relaxed text-sage-600 font-medium">
                Cultivate boundless loving-kindness through traditional Metta practices. Guided by experienced practitioners, sessions nurture a peaceful state that allows the universal consciousness within to naturally unfold into one's personality.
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
                Our Sanctuary
              </h2>
              
              <p className="text-sm md:text-base leading-relaxed text-sage-700 font-medium mb-8">
                Located away from the city's hum, nested within nature, providing the perfect acoustic and atmospheric environment for retreat.
              </p>
              
              <ul className="flex flex-col gap-4 text-xs font-semibold text-sage-600">
                <li className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">72/30 Rawatawatte Road, Moratuwa, Sri Lanka</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-gold-500 shrink-0" />
                  <span>+94 11 265 5653 | Mobile: +94 77 765 5396</span>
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
                  src={sanctuaryAerial}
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
          backgroundImage: `url(${mirrorWallBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Soft dark filter overlay */}
        <div className="absolute inset-0 bg-black/65 pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 flex flex-col items-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-wide text-center">
            The Mirror Wall
          </h2>
          <p className="font-serif text-lg md:text-xl text-gold-400 italic font-medium tracking-wide mt-2 text-center">
            reflecting the transformation of the Human Mind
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
                &ldquo;Before coming here, I carried deep stress and burdens of feelings. Through meditation, I have found a clarity I never thought I could. Now I know how to help others heal the relationship I have, and how to find peace within my own home, and view situations more clearly.&rdquo;
              </p>
              <p className="text-[10px] tracking-wider text-gold-400 font-bold uppercase mt-6 text-right">
                — A Participant of the retreat, Sri Lanka
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col justify-between bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-sm min-h-[220px] transition-all hover:bg-black/50">
              <p className="text-xs leading-relaxed text-cream-100 font-medium">
                &ldquo;The peace and stillness I experienced through meditation and engaging away from the daily rhythms of Vishva Niketan — I began to see myself so differently. Now I continue practicing mindfulness and allow its beauty to shine through my life.&rdquo;
              </p>
              <p className="text-[10px] tracking-wider text-gold-400 font-bold uppercase mt-6 text-right">
                — A Visitor from Germany
              </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col justify-between bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-sm min-h-[220px] transition-all hover:bg-black/50">
              <p className="text-xs leading-relaxed text-cream-100 font-medium">
                &ldquo;As a doctor, I often felt burnt out and overwhelmed. This program gave me the tools to restore my compassion and strength. I return to my work with a renewed heart, ready to serve with mindfulness and joy.&rdquo;
              </p>
              <p className="text-[10px] tracking-wider text-gold-400 font-bold uppercase mt-6 text-right">
                — A Healthcare Professional, Colombo
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
