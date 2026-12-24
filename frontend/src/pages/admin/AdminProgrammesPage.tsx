import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Plus, Pencil, Trash2, Upload, Eye, EyeOff, Sparkles, X, Download } from 'lucide-react'
import { supabase, uploadMediaFile } from '../../lib/supabase'
import { programmes as defaultProgrammes } from '../../data/content'
import type { CmsProgramme } from '../../types/cms'

const ICON_OPTIONS = [
  'lotus',
  'heart',
  'book',
  'users',
  'leaf',
  'stethoscope',
  'building',
  'sun',
  'handshake',
  'baby',
  'shield',
] as const

interface ProgrammeFormState {
  title: string
  description: string
  icon: string
  image_url: string
  sort_order: number
  is_published: boolean
}

const emptyForm: ProgrammeFormState = {
  title: '',
  description: '',
  icon: 'lotus',
  image_url: '',
  sort_order: 0,
  is_published: true,
}

export default function AdminProgrammesPage() {
  const [items, setItems] = useState<CmsProgramme[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<ProgrammeFormState>(emptyForm)

  const loadProgrammes = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    const { data, error: fetchError } = await supabase
      .from('programmes')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
    if (fetchError) {
      setError(fetchError.message)
    } else {
      setItems((data as CmsProgramme[]) ?? [])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    void loadProgrammes()
  }, [loadProgrammes])

  const openCreate = () => {
    setEditingId(null)
    setForm({ ...emptyForm, sort_order: items.length })
    setError(null)
    setShowForm(true)
  }

  const openEdit = (item: CmsProgramme) => {
    setEditingId(item.id)
    setForm({
      title: item.title,
      description: item.description,
      icon: item.icon,
      image_url: item.image_url ?? '',
      sort_order: item.sort_order,
      is_published: item.is_published,
    })
    setError(null)
    setShowForm(true)
  }

  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return
    setUploading(true)
    setError(null)
    try {
      const { publicUrl } = await uploadMediaFile(file, 'programmes')
      setForm((prev) => ({ ...prev, image_url: publicUrl }))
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
      icon: form.icon,
      image_url: form.image_url.trim() || null,
      sort_order: Number(form.sort_order) || 0,
      is_published: form.is_published,
    }

    const { error: saveError } = editingId
      ? await supabase.from('programmes').update(payload).eq('id', editingId)
      : await supabase.from('programmes').insert(payload)

    setSaving(false)
    if (saveError) {
      setError(saveError.message)
      return
    }

    setShowForm(false)
    setEditingId(null)
    await loadProgrammes()
  }

  const handleSeedDefaults = async () => {
    if (!supabase) return
    setSeeding(true)
    setError(null)
    const rows = defaultProgrammes.map((p, idx) => ({
      title: p.title,
      description: p.description,
      icon: p.icon,
      sort_order: idx,
      is_published: true,
    }))
    const { error: insertError } = await supabase.from('programmes').insert(rows)
    setSeeding(false)
    if (insertError) {
      setError(insertError.message)
      return
    }
    await loadProgrammes()
  }

  const handleDelete = async (item: CmsProgramme) => {
    if (!supabase) return
    if (!window.confirm(`Delete programme "${item.title}"?`)) return
    const { error: delError } = await supabase.from('programmes').delete().eq('id', item.id)
    if (delError) {
      setError(delError.message)
      return
    }
    await loadProgrammes()
  }

  const togglePublish = async (item: CmsProgramme) => {
    if (!supabase) return
    const { error: updError } = await supabase
      .from('programmes')
      .update({ is_published: !item.is_published })
      .eq('id', item.id)
    if (updError) {
      setError(updError.message)
      return
    }
    await loadProgrammes()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-sage-900">Programmes</h1>
          <p className="mt-1 text-sm text-sage-600">
            Manage meditation retreats, community programmes, and display order.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {items.length === 0 && !loading && (
            <button
              type="button"
              disabled={seeding}
              onClick={() => void handleSeedDefaults()}
              className="inline-flex items-center gap-2 rounded-lg border border-sage-300 bg-white px-4 py-2.5 text-sm font-semibold text-sage-800 hover:bg-cream-100 disabled:opacity-60 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              {seeding ? 'Importing...' : 'Import Default 11 Programmes'}
            </button>
          )}
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-sage-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sage-900 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Programme
          </button>
        </div>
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
              {editingId ? 'Edit Programme' : 'Create New Programme'}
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
              <label className="block text-sm font-semibold text-sage-800 mb-1">Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Meditation Retreats"
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-sage-800 mb-1">Icon</label>
              <select
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none bg-white"
              >
                {ICON_OPTIONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-sage-800 mb-1">Sort Order</label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-sage-800 mb-1">Description *</label>
              <textarea
                rows={3}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-sage-800 mb-1">
                Photo (optional)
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
                    onChange={(e) => void handleImageUpload(e.target.files?.[0])}
                  />
                </label>
                {form.image_url && (
                  <img
                    src={form.image_url}
                    alt="Preview"
                    className="h-12 w-20 rounded object-cover border border-cream-300"
                  />
                )}
              </div>
            </div>

            <div className="sm:col-span-2 flex items-center gap-2">
              <input
                id="programme-published"
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                className="h-4 w-4 accent-sage-800"
              />
              <label htmlFor="programme-published" className="text-sm font-medium text-sage-800">
                Published (visible on the Programmes page)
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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Programme'}
            </button>
          </div>
        </form>
      )}

      <div className="rounded-xl border border-cream-300 bg-white shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-sage-500">Loading programmes...</div>
        ) : items.length === 0 ? (
          <div className="p-10 text-center">
            <Sparkles className="mx-auto h-10 w-10 text-sage-300 mb-3" />
            <p className="text-sm font-medium text-sage-700">No custom programmes in database yet.</p>
            <p className="mt-1 text-xs text-sage-500">
              Click "Import Default 11 Programmes" to seed the existing programmes so you can edit
              them here, or add a new programme.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-cream-200">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-cream-50/50"
              >
                <div className="flex items-start gap-4 min-w-0">
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="h-14 w-20 shrink-0 rounded-lg object-cover border border-cream-200"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-sage-400">#{item.sort_order}</span>
                      <h3 className="font-serif text-lg font-bold text-sage-900">{item.title}</h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          item.is_published
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-sage-100 text-sage-600'
                        }`}
                      >
                        {item.is_published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-sage-600 line-clamp-2">{item.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void togglePublish(item)}
                    title={item.is_published ? 'Unpublish' : 'Publish'}
                    className="rounded-lg border border-cream-300 p-2 text-sage-600 hover:bg-cream-100 cursor-pointer"
                  >
                    {item.is_published ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    title="Edit"
                    className="rounded-lg border border-cream-300 p-2 text-sage-600 hover:bg-cream-100 cursor-pointer"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item)}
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
