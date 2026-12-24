import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Sparkles, Images, Image as ImageIcon, ArrowRight } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface Counts {
  events: number
  programmes: number
  albums: number
  photos: number
  customMedia: number
}

export default function AdminDashboardPage() {
  const [counts, setCounts] = useState<Counts>({
    events: 0,
    programmes: 0,
    albums: 0,
    photos: 0,
    customMedia: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) return
    let active = true

    Promise.all([
      supabase.from('events').select('id', { count: 'exact', head: true }),
      supabase.from('programmes').select('id', { count: 'exact', head: true }),
      supabase.from('gallery_albums').select('id', { count: 'exact', head: true }),
      supabase.from('gallery_photos').select('id', { count: 'exact', head: true }),
      supabase
        .from('site_media')
        .select('slot_key', { count: 'exact', head: true })
        .not('image_url', 'is', null),
    ]).then(([ev, pr, al, ph, sm]) => {
      if (!active) return
      setCounts({
        events: ev.count ?? 0,
        programmes: pr.count ?? 0,
        albums: al.count ?? 0,
        photos: ph.count ?? 0,
        customMedia: sm.count ?? 0,
      })
      setLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  const cards = [
    {
      title: 'Events',
      value: counts.events,
      subtitle: 'Upcoming & past events',
      to: '/admin/events',
      icon: CalendarDays,
    },
    {
      title: 'Programmes',
      value: counts.programmes,
      subtitle: 'Active retreat & community programmes',
      to: '/admin/programmes',
      icon: Sparkles,
    },
    {
      title: 'Event Gallery',
      value: `${counts.albums} / ${counts.photos}`,
      subtitle: 'Albums / Photos uploaded',
      to: '/admin/gallery',
      icon: Images,
    },
    {
      title: 'Site Images',
      value: counts.customMedia,
      subtitle: 'Custom image slots active',
      to: '/admin/media',
      icon: ImageIcon,
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-sage-900">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-sage-600">
          Manage events, programmes, event photo galleries, and page imagery for Vishva Niketan.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.title}
              to={card.to}
              className="group rounded-xl border border-cream-300 bg-white p-6 shadow-sm transition-all hover:border-gold-400 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage-100 text-sage-700 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-sage-400 group-hover:translate-x-0.5 group-hover:text-gold-600 transition-all" />
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-sage-500">
                  {card.title}
                </p>
                <p className="mt-1 font-serif text-3xl font-bold text-sage-900">
                  {loading ? '—' : card.value}
                </p>
                <p className="mt-1 text-xs text-sage-500">{card.subtitle}</p>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="rounded-xl border border-cream-300 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-xl font-bold text-sage-900">Quick Guide</h2>
        <ul className="mt-3 space-y-2 text-sm text-sage-700 list-disc pl-5">
          <li>
            <strong>Events:</strong> Published events automatically appear in the{' '}
            <em>Upcoming Events</em> section on the Home page.
          </li>
          <li>
            <strong>Programmes:</strong> Published programmes automatically appear on the{' '}
            <em>Programmes</em> page (if none exist yet, default programmes are shown).
          </li>
          <li>
            <strong>Event Gallery:</strong> Create an album for any event and upload multiple photos
            at once — published albums appear immediately on the public <em>Gallery</em> page.
          </li>
          <li>
            <strong>Site Images:</strong> Replace hero and section photos across the site without
            touching code.
          </li>
        </ul>
      </div>
    </div>
  )
}
