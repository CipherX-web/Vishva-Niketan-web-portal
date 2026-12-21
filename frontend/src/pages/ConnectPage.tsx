import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { siteConfig } from '../data/content'
import { MapPin, Phone, Mail, Send } from 'lucide-react'
import { useI18n } from '../i18n/context'

export default function ConnectPage() {
  const { t } = useI18n()
  const [searchParams] = useSearchParams()
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const submitted = searchParams.get('sent') === '1'
  const redirectUrl = `${window.location.origin}/connect?sent=1`

  return (
    <>
      <PageHero
        title={t('connect.heroTitle')}
        subtitle={t('connect.heroSubtitle')}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                label={t('connect.contactLabel')}
                title={t('connect.contactTitle')}
                align="left"
              />

              <div className="space-y-6">
                <div className="flex items-start gap-4 rounded-xl border border-sage-100 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sage-100 text-sage-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-sage-900">{t('connect.addressLabel')}</h3>
                    <p className="text-sm text-sage-600">{siteConfig.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-sage-100 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sage-100 text-sage-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-sage-900">{t('connect.phoneLabel')}</h3>
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                      className="block text-sm text-sage-600 hover:text-sage-800"
                    >
                      {siteConfig.phone}
                    </a>
                    <a
                      href={`tel:${siteConfig.phoneAlt.replace(/\s/g, '')}`}
                      className="block text-sm text-sage-600 hover:text-sage-800"
                    >
                      {siteConfig.phoneAlt}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-sage-100 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sage-100 text-sage-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-sage-900">{t('connect.emailLabel')}</h3>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm text-sage-600 hover:text-sage-800"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-sage-100 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sage-100 text-sage-600">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-sage-900">{t('connect.socialLabel')}</h3>
                    <a
                      href={siteConfig.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-sage-600 hover:text-sage-800"
                    >
                      {t('connect.facebookText')}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl">
                <iframe
                  title="Vishva Niketan Location"
                  src="https://maps.google.com/maps?q=72/30+Rawatawatte+Road+Moratuwa+Sri+Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div>
              <SectionHeading
                label={t('connect.messageLabel')}
                title={t('connect.messageTitle')}
                align="left"
              />

              {submitted ? (
                <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900 shadow-sm">
                  <div className="mb-2 flex items-center gap-2 font-semibold">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    {t('connect.sentTitle')}
                  </div>
                  <p className="text-sm leading-relaxed text-emerald-800">
                    {t('connect.sentDesc')}
                  </p>
                </div>
              ) : null}

              <form
                action={`https://formsubmit.co/${siteConfig.email}`}
                method="POST"
                className="space-y-5 rounded-2xl border border-sage-100 bg-white p-8 shadow-sm"
              >
                <input type="hidden" name="_subject" value="New enquiry from Vishva Niketan website" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value={redirectUrl} />

                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-sage-700">
                    {t('connect.nameLabel')}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full rounded-lg border border-sage-200 px-4 py-2.5 text-sage-900 transition-colors outline-none focus:border-sage-400 focus:ring-2 focus:ring-sage-100"
                    placeholder={t('connect.namePlaceholder')}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-sage-700">
                    {t('connect.emailFieldLabel')}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full rounded-lg border border-sage-200 px-4 py-2.5 text-sage-900 transition-colors outline-none focus:border-sage-400 focus:ring-2 focus:ring-sage-100"
                    placeholder={t('connect.emailFieldPlaceholder')}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-sage-700">
                    {t('connect.phoneFieldLabel')}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full rounded-lg border border-sage-200 px-4 py-2.5 text-sage-900 transition-colors outline-none focus:border-sage-400 focus:ring-2 focus:ring-sage-100"
                    placeholder={t('connect.phoneFieldPlaceholder')}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-sage-700">
                    {t('connect.messageFieldLabel')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full resize-none rounded-lg border border-sage-200 px-4 py-2.5 text-sage-900 transition-colors outline-none focus:border-sage-400 focus:ring-2 focus:ring-sage-100"
                    placeholder={t('connect.messageFieldPlaceholder')}
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-sage-700 px-8 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-sage-600"
                >
                  {t('connect.sendButton')}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
