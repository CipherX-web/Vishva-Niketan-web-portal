import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Plus, Pencil, Trash2, Upload, Eye, EyeOff, CalendarDays, X } from 'lucide-react'
import { supabase, uploadMediaFile } from '../../lib/supabase'
import type { CmsEvent } from '../../types/cms'

interface EventFormState {
  title: string
  description: string
  event_date: string
  time_range: string
  location: string
  cover_image_url: string
  is_published: boolean
}

const emptyForm: EventFormState = {
  title: '',
  description: '',
  event_date: new Date().toISOString().slice(0, 10),
  time_range: '',
  location: 'Vishva Niketan Peace Centre, Moratuwa',
  cover_image_url: '',
  is_published: true,
}

export default function AdminEventsPage() {
  const [events, setEvents] = useState<CmsEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<EventFormState>(emptyForm)

  const loadEvents = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    const { data, error: fetchError } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: true })
    if (fetchError) {
      setError(fetchError.message)
    } else {
      setEvents((data as CmsEvent[]) ?? [])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    void loadEvents()
  }, [loadEvents])

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm)
    setError(null)
    setShowForm(true)
  }

  const openEdit = (ev: CmsEvent) => {
    setEditingId(ev.id)
    setForm({
      title: ev.title,
      description: ev.description,
      event_date: ev.event_date,
      time_range: ev.time_range,
      location: ev.location,
      cover_image_url: ev.cover_image_url ?? '',
      is_published: ev.is_published,
    })
    setError(null)
    setShowForm(true)
  }

  const handleCoverUpload = async (file: File | undefined) => {
    if (!file) return
    setUploading(true)
    setError(null)
    try {
      const { publicUrl } = await uploadMediaFile(file, 'events')
      setForm((prev) => ({ ...prev, cover_image_url: publicUrl }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload image.')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setSaving(true)
    setError(null)

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      event_date: form.event_date,
      time_range: form.time_range.trim(),
      location: form.location.trim(),
      cover_image_url: form.cover_image_url.trim() || null,
      is_published: form.is_published,
    }

    const { error: saveError } = editingId
      ? await supabase.from('events').update(payload).eq('id', editingId)
      : await supabase.from('events').insert(payload)

    setSaving(false)
    if (saveError) {
      setError(saveError.message)
      return
    }

    setShowForm(false)
    setEditingId(null)
    await loadEvents()
  }

  const handleDelete = async (ev: CmsEvent) => {
    if (!supabase) return
    if (!window.confirm(`Delete event "${ev.title}"?`)) return
    const { error: delError } = await supabase.from('events').delete().eq('id', ev.id)
    if (delError) {
      setError(delError.message)
      return
    }
    await loadEvents()
  }

  const togglePublish = async (ev: CmsEvent) => {
    if (!supabase) return
    const { error: updError } = await supabase
      .from('events')
      .update({ is_published: !ev.is_published })
      .eq('id', ev.id)
    if (updError) {
      setError(updError.message)
      return
    }
    await loadEvents()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-sage-900">Events</h1>
          <p className="mt-1 text-sm text-sage-600">
            Add and manage upcoming retreats, meditation sessions, and special events.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-sage-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sage-900 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Event
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-cream-300 bg-white p-6 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between border-b border-cream-200 pb-3">
            <h2 className="font-serif text-xl font-bold text-sage-900">
              {editingId ? 'Edit Event' : 'Create New Event'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-1.5 text-sage-500 hover:bg-cream-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-sage-800 mb-1">Event Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Metta Meditation Programme"
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-sage-800 mb-1">Event Date *</label>
              <input
                type="date"
                required
                value={form.event_date}
                onChange={(e) => setForm({ ...form, event_date: e.target.value })}
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-sage-800 mb-1">Time Range</label>
              <input
                type="text"
                value={form.time_range}
                onChange={(e) => setForm({ ...form, time_range: e.target.value })}
                placeholder="e.g., 8:00 AM - 4:00 PM"
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-sage-800 mb-1">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-sage-800 mb-1">Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Brief details shown on the Home page..."
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-sage-800 mb-1">
                Cover Image (optional)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 rounded-lg border border-cream-300 bg-cream-50 px-3.5 py-2 text-xs font-semibold text-sage-700 hover:bg-cream-100 cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? 'Uploading...' : 'Upload Image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) => void handleCoverUpload(e.target.files?.[0])}
                  />
                </label>
                {form.cover_image_url && (
                  <img
                    src={form.cover_image_url}
                    alt="Preview"
                    className="h-12 w-20 rounded object-cover border border-cream-300"
                  />
                )}
              </div>
            </div>

            <div className="sm:col-span-2 flex items-center gap-2">
              <input
                id="event-published"
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                className="h-4 w-4 accent-sage-800"
              />
              <label htmlFor="event-published" className="text-sm font-medium text-sage-800">
                Published (visible on the public website)
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-cream-300 px-4 py-2 text-sm font-medium text-sage-700 hover:bg-cream-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="rounded-lg bg-gold-500 px-5 py-2 text-sm font-semibold text-white hover:bg-gold-600 disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      )}

      <div className="rounded-xl border border-cream-300 bg-white shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-sage-500">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="p-10 text-center">
            <CalendarDays className="mx-auto h-10 w-10 text-sage-300 mb-3" />
            <p className="text-sm font-medium text-sage-700">No events created yet.</p>
            <p className="mt-1 text-xs text-sage-500">
              Until you add events here, the Home page displays the default sample events.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-cream-200">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-cream-50/50"
              >
                <div className="flex items-start gap-4 min-w-0">
                  {ev.cover_image_url ? (
                    <img
                      src={ev.cover_image_url}
                      alt={ev.title}
                      className="h-16 w-24 shrink-0 rounded-lg object-cover border border-cream-200"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-sage-100 text-sage-800">
                      <span className="text-[10px] font-bold uppercase">
                        {new Date(`${ev.event_date}T00:00:00`).toLocaleDateString('en-US', {
                          month: 'short',
                        })}
                      </span>
                      <span className="font-serif text-xl font-bold leading-none">
                        {new Date(`${ev.event_date}T00:00:00`).getDate()}
                      </span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-lg font-bold text-sage-900 truncate">
                        {ev.title}
                      </h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          ev.is_published
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-sage-100 text-sage-600'
                        }`}
                      >
                        {ev.is_published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-gold-600 mt-0.5">
                      {ev.event_date}
                      {ev.time_range ? ` • ${ev.time_range}` : ''}
                    </p>
                    {ev.description && (
                      <p className="mt-1 text-xs text-sage-600 line-clamp-2">{ev.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void togglePublish(ev)}
                    title={ev.is_published ? 'Unpublish' : 'Publish'}
                    className="rounded-lg border border-cream-300 p-2 text-sage-600 hover:bg-cream-100 cursor-pointer"
                  >
                    {ev.is_published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(ev)}
                    title="Edit"
                    className="rounded-lg border border-cream-300 p-2 text-sage-600 hover:bg-cream-100 cursor-pointer"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(ev)}
                    title="Delete"
                    className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
