import { Link } from 'react-router-dom'
import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { useI18n } from '../i18n/context'
import {
  Archive,
  BookOpen,
  Check,
  Globe,
  GraduationCap,
  Landmark,
  MessageCircle,
  Users,
} from 'lucide-react'

export default function ResourcesPage() {
  const { t } = useI18n()

  const audiences = [
    t('resources.a0'),
    t('resources.a1'),
    t('resources.a2'),
    t('resources.a3'),
  ]

  const honors = [
    t('resources.h0'),
    t('resources.h1'),
    t('resources.h2'),
    t('resources.h3'),
    t('resources.h4'),
  ]

  const archiveItems = [
    t('resources.ar0'),
    t('resources.ar1'),
    t('resources.ar2'),
    t('resources.ar3'),
  ]

  return (
    <>
      <PageHero
        title={t('resources.heroTitle')}
        subtitle={t('resources.heroSubtitle')}
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuAethzFYCa--GPSI-ijvGFFnnqOD8dJkNRxWMFb0xesubHR5zytq5cBMjsQtcRrtvVam_O7TeJtxXr_5AjUIZb9MkvSRsfxuxqHKCXPxhn2n_j1vBLYLybT_na-S2leKW5m2KokpYBU6vEA2XRyP8ulEX4C-bfvxsmwpZqxroZqJA6altI3G67EV7nLxJe_3b5EiF43oCLYnVEjD6eJ8bjjZadKswTw_a916ARsRRH_ucpBvRklycjOSg6tpund6t-TxJB0la7Hh1Kh"
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-12">
          <div className="overflow-hidden rounded-lg bg-cream-100 shadow-lg lg:col-span-7">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXgYp00F40H2V0acF3qcUbG_fwXTRVfEujteJrSN833-MgMbPLEGPgVqlbdIH7kV6-RepZAfLxaYDGBLWj6L3vE1Q11yC4qitKBDUl-LS1ME-7RqIvps3-Wx2ylbwVG703BZ1XxZgtQSB7KM_ZO1DwoSz9TiXlRLyV7gTucXHbBdcZ4wlNwhdCIcsprqxZbFqlpSmc4e0rYZ_eecrtqRMnVCHTczkmvFM7gs9PgS6HjBcie-kCJ24QcGaSbIuuFJnGufCGOKHnx0up"
              alt="Curated exhibition display"
              className="aspect-[2.1] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="mb-4 text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
              {t('resources.exhibitionLabel')}
            </p>
            <h2 className="font-serif text-4xl font-semibold text-sage-900 md:text-5xl">
              {t('resources.exhibitionTitle')}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-sage-600">
              {t('resources.exhibitionDesc')}
            </p>
            <div className="mt-8">
              <p className="mb-3 text-sm font-bold tracking-wider text-sage-800 uppercase">
                {t('resources.focusGroups')}
              </p>
              <div className="flex flex-wrap gap-3">
                {audiences.map((audience) => (
                  <span
                    key={audience}
                    className="rounded-full bg-cream-100 px-4 py-2 text-sm font-semibold text-sage-700"
                  >
                    {audience}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8 flex gap-4 rounded-lg border border-cream-300 bg-white p-5 shadow-sm">
              <MessageCircle className="mt-1 h-6 w-6 flex-none text-gold-600" />
              <p className="text-sage-600">
                {t('resources.exhibitionNote')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-100 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading label={t('resources.centersLabel')} title={t('resources.centersTitle')} />
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-lg border border-cream-300 bg-white p-8 shadow-sm md:p-10">
              <div className="mb-8 flex items-start justify-between gap-6">
                <h3 className="font-serif text-3xl font-semibold text-sage-900">
                  {t('resources.museumTitle')}
                </h3>
                <Landmark className="h-10 w-10 flex-none text-gold-500" />
              </div>
              <p className="leading-relaxed text-sage-600">
                {t('resources.museumDesc')}
              </p>
              <div className="mt-8">
                <p className="mb-4 text-sm font-bold tracking-wider text-sage-800 uppercase">
                  {t('resources.honorsLabel')}
                </p>
                <ul className="grid gap-3 text-sage-600 sm:grid-cols-2">
                  {honors.map((honor) => (
                    <li key={honor} className="flex items-center gap-2">
                      <Check className="h-4 w-4 flex-none text-gold-600" />
                      {honor}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="overflow-hidden rounded-lg border border-cream-300 bg-white shadow-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7hS7wk5nYbFgo70n9qpm573BcKsBWMghBO7xPj7dQJVOGNS1FLH0mYw7GuYFWJWLmYinfCK89jMp2Xxw2M_Znop_4cxc0Tu04_6olxQ0PkfREncdYx1qHqVDtlSGiinzCQDKBRBcSk6beuaW3_wINBt9is4FTiM4yI3ftwpqJh9VeK8S3OjtUkMwOY-bj71hQEFLVDjtREY3obY17k_z2ZbbvjTFbjsrastIYNZxZX_mQAon3I3e3xV-j4JpfTwAo5rp_61pbxY3S"
                alt="Peace library interior"
                className="h-56 w-full object-cover"
              />
              <div className="p-8 md:p-10">
                <div className="mb-6 flex items-start justify-between gap-6">
                  <h3 className="font-serif text-3xl font-semibold text-sage-900">
                    {t('resources.libraryTitle')}
                  </h3>
                  <BookOpen className="h-10 w-10 flex-none text-gold-500" />
                </div>
                <p className="leading-relaxed text-sage-600">
                  {t('resources.libraryDesc')}
                </p>
                <div className="mt-8 rounded-lg bg-sage-900 p-6 text-cream-50">
                  <p className="flex items-center gap-3 font-serif text-xl font-semibold">
                    <GraduationCap className="h-6 w-6 text-gold-400" />
                    {t('resources.tripitakaTitle')}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-sage-200">
                    {t('resources.tripitakaDesc')}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-28">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtXS0h5J4rU-uYLflyxbt-grTydaSQ38az4jb4zX_CvfRtjY2OXtHjpZwh6ncjXHTG72CMRbSQXtlfCUwtwC7xZTYQspQIYB_weTkiB8-dH9YB2dFWN4Lqi6fVjIzIr3X6bGD3Ls6Jd97sKtNRJnDo-ygcnQNoFa3iPWmHyZHfPTqq247hdAWVhn5nyLiZjGr2PIy9QFEuj9JMR8A2gqQCjH4gGcNbsX7Nt25e2XmdETiwq6gWQJUZ49ILYIAiAEdrjBQ3Ve4M6t-U"
          alt="Aerial view of Vishva Niketan sanctuary"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-sage-950/60" />
        <div className="relative mx-auto flex max-w-7xl justify-end px-4">
          <div className="max-w-xl rounded-lg border border-white/20 bg-cream-50/95 p-8 shadow-2xl backdrop-blur md:p-10">
            <p className="mb-4 text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
              {t('resources.repoLabel')}
            </p>
            <h2 className="font-serif text-4xl font-semibold text-sage-900 md:text-5xl">
              {t('resources.repoTitle')}
            </h2>
            <p className="mt-5 leading-relaxed text-sage-600">
              {t('resources.repoDesc')}
            </p>
            <div className="mt-8 rounded-lg bg-sage-900 p-6 text-cream-50">
              <div className="flex items-center gap-4">
                <Archive className="h-9 w-9 text-gold-400" />
                <div>
                  <h3 className="font-serif text-2xl font-semibold">
                    {t('resources.portalTitle')}
                  </h3>
                  <p className="text-sm font-semibold tracking-wider text-sage-300 uppercase">
                    {t('resources.digitalArchives')}
                  </p>
                </div>
              </div>
              <ul className="mt-6 grid gap-3 text-sm text-sage-200 sm:grid-cols-2">
                {archiveItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Globe className="h-4 w-4 flex-none text-gold-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <Users className="mx-auto mb-6 h-12 w-12 text-gold-500" />
          <h2 className="font-serif text-4xl font-semibold text-sage-900">
            {t('resources.contributeTitle')}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-sage-600">
            {t('resources.contributeDesc')}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/connect"
              className="rounded-full bg-sage-800 px-8 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-sage-700"
            >
              {t('resources.researchCta')}
            </Link>
            <Link
              to="/connect"
              className="rounded-full border border-gold-600 px-8 py-3 text-sm font-semibold text-gold-700 transition-colors hover:bg-gold-50"
            >
              {t('resources.preserveCta')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
