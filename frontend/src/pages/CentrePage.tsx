import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import {
  Bed,
  Check,
  Circle,
  Footprints,
  Leaf,
  Snowflake,
  Sun,
  Trees,
  Utensils,
} from 'lucide-react'

const kutis = [
  {
    title: 'Metta',
    meaning: 'Loving-kindness',
    details: [
      'Single bed non-A/C configuration',
      '4 rooms with 2 beds per room',
      'Courtyard and verandah access',
    ],
    highlight: 'Garden View',
    icon: Trees,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1BfqtzHnoGDBUvyTojJfMaHJhWhLf-sBupRvNXPCFV_ZyBeXbNeIn3WDDr_g1Uue9hEZkR5lT9MWuXyOBVHEzhDWmuOrVzQbfShbgJKney2Ub8UN41MU3_xPP8eGERQREm7nCSSi79_x0bG67AvbCDewNiweWUAS3ETjw3WNNS_81sv-Ueik4lzQsbUltorsOZ36h9Ogw6SNgtRQc3_DVRODxMHs81SAu0ivn2AVN2jPFZs2laIJK0sBC0DX3IfWjnzAHwzYMr3E',
  },
  {
    title: 'Karuna',
    meaning: 'Compassion',
    details: [
      'Single bed with A/C and hot water available',
      'Single bed non-A/C option',
      'Faces the water garden',
    ],
    highlight: 'Optional Climate Control',
    icon: Snowflake,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAsdW_XCCC4ZeEA0AmP7HNP6l13ez2WhHuk6Q2t90IpgdggAldf_xlf4stopsgOfG4N171c9H0xuSErTbn11LzoThitg26Kt7tfcGlY6860bR4UnpQ7mRORYFO_biRii-eh-CX8DcrQp5-VgqmOBlF5Y8qoXTLyvPub4qotprP7rog88TXHNMfjsPTDUAjCNGhxi-cIRFxdw49TovhoggHOXNuDEOs9oEapIFZZIfsqx5pCCccQFSejrrif2CPGFgJyUd9EYHBioao',
  },
  {
    title: 'Muditha',
    meaning: 'Altruistic Joy',
    details: [
      'Single bed non-A/C configuration',
      'Shared inner courtyard',
      'Designed for silence and reflection',
    ],
    highlight: 'Silence Zone',
    icon: Leaf,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdoG0SzYVsGZRMATHNswLHjndlZfHBIDN7h_jUFEYEZWZX1xkgNOvQogfM9rMhxg9wQnmZMm7G3Hs_8VCBdE647PM2QplO7doIrvnrR_sh439X8GdMsc5a5-rFZPvH_pongQxLCfNN8B_YIMbDl2KNBBeHFNHKj-dQFXA_lDkcUM0YtRDIZxLmNHUJ5WFlLwG6VlUlAaZT-6RIO4v6MPj8A7ebIFhNrM_ylNlyNcujFtPCZUDMfSMifW0FglXKlE9_mKQGNuukU_U',
  },
  {
    title: 'Upekkha',
    meaning: 'Equanimity',
    details: [
      'Single bed non-A/C configuration',
      'Verandah for walking meditation',
      'Contemplative retreat lifestyle',
    ],
    highlight: 'Walking Path',
    icon: Footprints,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA5lE37cFwD39dRzAUA-9O1zXkkby3kHyFIb4uaWUG2CQTJHot_9APNTtEnZ63W1rdW26WSNF45Fn3iMBeyNYvBWM7gPHYkUE87VaRz0-ZYQeFbpcMm5PJtBUchkvA5TSEttxUkpJGKSPkDOnQzbmfxtkf6Zenw4kndPCDamzG4p_LVT733ZjqKjSXZfkzgHS1X0JjusG88CKcj04JwKiWPU_QNbWUY2mDJFbINnt7pyjBJ7Sj9ael4_4ndnvQ_oQASuPBAPeX_mR8',
  },
]

const facilities = [
  'Meditation Hall (The Inner Sanctum)',
  'Main Auditorium for Teachings',
  'Communal Dining Area',
  'Garden and Hidden Nature Pockets',
]

const diningSchedule = [
  ['06:00', 'Bed Tea'],
  ['07:30', 'Breakfast (Vegetarian)'],
  ['10:00', 'Morning Tea with Two Snacks'],
  ['12:30', 'Lunch (Vegetarian)'],
  ['15:00', 'Afternoon Tea with Two Snacks'],
  ['18:30', 'Dinner (Vegetarian)'],
]

const packages = [
  {
    title: 'Full Board Package',
    subtitle: 'Residential retreat experience',
    icon: Bed,
    items: [
      'Kuti accommodation',
      'Three mindful meals',
      'Morning and afternoon tea',
      'Full use of sanctuary grounds',
    ],
  },
  {
    title: 'Day Package',
    subtitle: 'Non-residential participation',
    icon: Sun,
    items: [
      'Wholesome lunch',
      'Refreshing afternoon tea',
      'Programme facility access',
      'Meditative spaces access',
    ],
  },
]

export default function CentrePage() {
  return (
    <>
      <PageHero
        title="Dwellings & Sacred Spaces"
        subtitle="Simple, peaceful accommodation designed to support silence, mindfulness, rest, and deep retreat in harmony with the natural environment."
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuBeQfwpbXWzubSxsLiNM6fhmaNhkObZdClfwMY6nzstZkaT5WrujWf97K8G1BiO9cggqWediCqhEnTFzmOdAJ8bwtyFhzeotLG5Wvsfta81wDfwIwqnwWZMwMgBncgjl4IhW4g8rdDrnpY53XEwzq2xlAJWK93df-r612rrYJve9h49fqYc7loZjDBclUsNKIBXHxNKSvlgx2eW9lDjqIA0laEmfg5D4hxDXjdl7lf8USOii4ZpRHIEQsqpQp7qq2pm7-zQSAtDQqYx"
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <p className="mb-5 text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
            Our Philosophy
          </p>
          <p className="font-serif text-3xl leading-snug text-sage-900 italic md:text-4xl">
            The Vishva Niketan International Peace Centre offers simple and peaceful
            kuti-style accommodation designed to support silence, mindfulness, rest,
            and deep retreat experiences.
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-sage-600">
            Surrounded by nature and carefully maintained for privacy and tranquility,
            the residential spaces encourage reflection, meditation, and inner balance.
          </p>
        </div>
      </section>

      <section className="bg-cream-100 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label="Accommodation"
            title="The Brahma Vihara Kutis"
            description="Our four main kutis are named after the Four Sublime States in Buddhist philosophy, offering a sanctuary for mindful living."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {kutis.map(({ title, meaning, details, highlight, icon: Icon, image }) => (
              <article
                key={title}
                className="overflow-hidden rounded-lg border border-cream-300 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={image}
                  alt={`${title} kuti accommodation`}
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="font-serif text-3xl font-semibold text-sage-900">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm italic text-gold-600">{meaning}</p>
                  <ul className="mt-5 space-y-2 text-sm leading-relaxed text-sage-600">
                    {details.map((detail) => (
                      <li key={detail} className="flex gap-2">
                        <Circle className="mt-2 h-1.5 w-1.5 flex-none fill-gold-500 text-gold-500" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center gap-2 border-t border-cream-200 pt-5 text-sm font-semibold tracking-wide text-sage-700 uppercase">
                    <Icon className="h-4 w-4 text-gold-500" />
                    {highlight}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 border-t border-cream-300 pt-6 text-center text-sage-600">
            Total kuti capacity: 27 participants. Canopy beds: 20, iron beds with
            mattresses: 6, wooden beds: 4.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-12">
          <div className="rounded-lg bg-sage-900 p-8 text-cream-50 md:p-12 lg:col-span-7">
            <p className="mb-4 text-xs font-bold tracking-[0.25em] text-gold-400 uppercase">
              Communal Living
            </p>
            <h2 className="font-serif text-4xl font-semibold md:text-5xl">
              Group & Youth Dormitories
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sage-200">
              Equipped with shared washroom facilities. Ideal for youth programmes,
              meditation retreats, workshops, and short-term residential group stays.
            </p>
            <div className="mt-8 grid gap-4 border-t border-sage-700 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold tracking-widest text-gold-400 uppercase">
                  Male Dormitory
                </p>
                <p className="mt-2 font-serif text-3xl">13 Beds</p>
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest text-gold-400 uppercase">
                  Female Dormitory
                </p>
                <p className="mt-2 font-serif text-3xl">12 Beds</p>
              </div>
            </div>
          </div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBihVY6cCC48usg3Th9iqIM4MGFsG64FBuy2kkcs0KYzMH6WIoVrV9ein5aKfzIiSZuefASjJ-xA2dmSvs2rbqGwXsJdjbLDYtTxS2yB5TSn1TF-icCozn0M_yL8LpeK5W4uitvkhQk1J0OBy-lnqXhvkwlbQJxm7hd1sfq8gju0jZbnd2o4H2LvARgeQjsqWIRMXxtdPw2rXXhoSAJ-nNLA_uPkR8dCHK6ofDH1Ai3d0Bx5BNDTkXzeO3g1t30zxEoYjD64G-2LPo"
            alt="Meditation hall interior"
            className="min-h-96 rounded-lg object-cover lg:col-span-5 lg:h-full"
          />
          <div className="relative min-h-[420px] overflow-hidden rounded-lg lg:col-span-5">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0FjYD-ohVa4VlEcUh8ZFRAJWZQan7NN-JmWaC7iEMg0VH-Vx1VoWw_5jSl5WhhLQJsUjRKWLeOHcJ03dOyiNAYXQthQSuc_Yw5EFJvtj4dCoIBjRu4qawCZOcjBMdeSBaN--7G0vDV5_ZFT3p5QVS7CuF_Qs7W3CYWWGprYxwIWUWL5GRXLRt8a4gWkAXSYNVVwyKwE0RrhhtMMlftEul_X-qffPjJqBh1Fr4JeGe6SVic1nTV1bGc0F1Ij-fwWHoFFb8vX32kHk"
              alt="Buddha statue sanctuary"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sage-950/90 via-sage-950/35 to-transparent p-8 flex flex-col justify-end md:p-10">
              <h2 className="font-serif text-4xl font-semibold text-white">
                Sanctuary Facilities
              </h2>
              <ul className="mt-5 space-y-3 text-sage-100">
                {facilities.map((facility) => (
                  <li key={facility} className="flex items-center gap-3">
                    <Circle className="h-2 w-2 flex-none fill-gold-400 text-gold-400" />
                    {facility}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-lg border border-cream-300 bg-cream-100 p-8 md:p-12 lg:col-span-7">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="mb-4 text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
                  Nourishment
                </p>
                <h2 className="font-serif text-4xl font-semibold text-sage-900 md:text-5xl">
                  Mindful Vegetarian Dining
                </h2>
              </div>
              <Utensils className="h-10 w-10 flex-none text-gold-500" />
            </div>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sage-600">
              All meals served at Vishva Niketan are vegetarian and prepared mindfully
              to support health, simplicity, and wellbeing.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {diningSchedule.map(([time, meal]) => (
                <div key={`${time}-${meal}`} className="border-l border-gold-400 pl-4">
                  <p className="text-xs font-bold tracking-wider text-sage-500">
                    {time}
                  </p>
                  <p className="mt-1 font-serif text-lg font-semibold text-sage-900">
                    {meal}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-cream-300 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4">
          <SectionHeading
            label="Retreat Packages"
            title="Plan Your Stay"
            description="Choose a residential or day package according to the rhythm of your programme."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {packages.map(({ title, subtitle, icon: Icon, items }) => (
              <div
                key={title}
                className="rounded-lg border border-cream-300 p-8 text-center shadow-sm"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-sage-100 text-gold-600">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-serif text-3xl font-semibold text-sage-900">
                  {title}
                </h3>
                <p className="mt-2 text-sage-600">{subtitle}</p>
                <ul className="mx-auto mt-8 max-w-xs space-y-3 text-left text-sage-700">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 flex-none text-gold-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/connect"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-[2px] border border-gold-600 px-6 py-3 text-xs font-bold tracking-widest text-gold-700 uppercase transition-all hover:bg-gold-600 hover:text-white"
                >
                  Inquire for Rates
                </a>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm italic leading-relaxed text-sage-500">
            Price list valid from 01.04.2026 to 31.07.2026. Due to rising
            operational costs in Sri Lanka, including increases in fuel, food,
            electricity, and water expenses, prices may be revised periodically.
          </p>
        </div>
      </section>

      <section className="bg-cream-100 py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 md:grid-cols-[220px_1fr]">
          <div className="aspect-square overflow-hidden rounded-full border-4 border-white shadow-lg">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy7zuV3XLwoQqfvCdzkDWXPtnx-eftptmoWHzzF6WZa03pyBW-shJyQiEYwO24lPnbd7o8M3y7H-j2p493tZX0-DLrckTU0FgdRH3tfwQHCrjxKUAN2cboGwS45HhFP3HHulukITddlxPP4xrDmmeF3eB2r8PO5BDoD_1ONjtgSUUsw3j4GnbJGzZ2n0ad1UbucfCWMadE39TeUJCk3pdKKVJcZHCD5HO4QRWuIdm5LokxBxSYmxd9pNLp9QSKHlM4vCRYcAq30Aw"
              alt="Quiet sanctuary detail"
              className="h-full w-full object-cover"
            />
          </div>
          <blockquote>
            <p className="font-serif text-3xl leading-snug text-sage-900 italic md:text-4xl">
              In the stillness of a dedicated space, the mind finds its natural
              rhythm. Our kutis are not just rooms; they are vessels for
              transformation.
            </p>
            <footer className="mt-6 text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
              Sanctuary Leadership
            </footer>
          </blockquote>
        </div>
      </section>
    </>
  )
}
