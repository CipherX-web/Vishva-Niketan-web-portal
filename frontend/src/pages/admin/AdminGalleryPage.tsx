import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Plus, Trash2, Upload, Eye, EyeOff, Images, Star, X } from 'lucide-react'
import { deleteMediaFile, supabase, uploadMediaFile } from '../../lib/supabase'
import type { CmsEvent, GalleryAlbum, GalleryPhoto } from '../../types/cms'

interface AlbumFormState {
  title: string
  description: string
  event_date: string
  event_id: string
  is_published: boolean
}

const emptyAlbumForm: AlbumFormState = {
  title: '',
  description: '',
  event_date: new Date().toISOString().slice(0, 10),
  event_id: '',
  is_published: true,
}

export default function AdminGalleryPage() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([])
  const [events, setEvents] = useState<CmsEvent[]>([])
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingCount, setUploadingCount] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [form, setForm] = useState<AlbumFormState>(emptyAlbumForm)

  const loadData = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    const [albumsRes, eventsRes] = await Promise.all([
      supabase
        .from('gallery_albums')
        .select('*, photos:gallery_photos(*)')
        .order('event_date', { ascending: false, nullsFirst: false })
        .order('created_at', { ascending: false }),
      supabase.from('events').select('*').order('event_date', { ascending: false }),
    ])

    if (albumsRes.error) {
      setError(albumsRes.error.message)
    } else {
      const sorted = ((albumsRes.data as GalleryAlbum[]) ?? []).map((album) => ({
        ...album,
        photos: [...(album.photos ?? [])].sort((a, b) => a.sort_order - b.sort_order),
      }))
      setAlbums(sorted)
      setSelectedAlbumId((prev) =>
        prev && sorted.some((a) => a.id === prev) ? prev : (sorted[0]?.id ?? null),
      )
    }

    if (!eventsRes.error && eventsRes.data) {
      setEvents(eventsRes.data as CmsEvent[])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    void loadData()
  }, [loadData])

  const selectedAlbum = albums.find((a) => a.id === selectedAlbumId) ?? null

  const handleCreateAlbum = async (e: FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setSaving(true)
    setError(null)

    const { data, error: insError } = await supabase
      .from('gallery_albums')
      .insert({
        title: form.title.trim(),
        description: form.description.trim(),
        event_date: form.event_date || null,
        event_id: form.event_id || null,
        is_published: form.is_published,
      })
      .select()
      .single()

    setSaving(false)
    if (insError) {
      setError(insError.message)
      return
    }

    setShowCreateForm(false)
    setForm(emptyAlbumForm)
    await loadData()
    if (data?.id) {
      setSelectedAlbumId(data.id as string)
    }
  }

  const handleUploadPhotos = async (files: FileList | null) => {
    if (!supabase || !selectedAlbum || !files || files.length === 0) return
    setError(null)
    const fileArray = Array.from(files)
    setUploadingCount(fileArray.length)

    try {
      const startOrder = selectedAlbum.photos?.length ?? 0
      let firstUploadedUrl: string | null = null

      for (let i = 0; i < fileArray.length; i++) {
        const file = fileArray[i]
        const { publicUrl, storagePath } = await uploadMediaFile(file, 'gallery')
        if (!firstUploadedUrl) firstUploadedUrl = publicUrl

        const { error: photoErr } = await supabase.from('gallery_photos').insert({
          album_id: selectedAlbum.id,
          image_url: publicUrl,
          storage_path: storagePath,
          caption: '',
          sort_order: startOrder + i,
        })
        if (photoErr) throw photoErr
        setUploadingCount((c) => Math.max(0, c - 1))
      }

      // Automatically set first photo as album cover if no cover is set yet
      if (!selectedAlbum.cover_image_url && firstUploadedUrl) {
        await supabase
          .from('gallery_albums')
          .update({ cover_image_url: firstUploadedUrl })
          .eq('id', selectedAlbum.id)
      }

      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload photos.')
    } finally {
      setUploadingCount(0)
    }
  }

  const handleSetCover = async (photo: GalleryPhoto) => {
    if (!supabase || !selectedAlbum) return
    const { error: updError } = await supabase
      .from('gallery_albums')
      .update({ cover_image_url: photo.image_url })
      .eq('id', selectedAlbum.id)
    if (updError) {
      setError(updError.message)
      return
    }
    await loadData()
  }

  const handleUpdateCaption = async (photo: GalleryPhoto, caption: string) => {
    if (!supabase) return
    await supabase.from('gallery_photos').update({ caption }).eq('id', photo.id)
  }

  const handleDeletePhoto = async (photo: GalleryPhoto) => {
    if (!supabase) return
    if (!window.confirm('Remove this photo from the gallery?')) return
    const { error: delError } = await supabase.from('gallery_photos').delete().eq('id', photo.id)
    if (delError) {
      setError(delError.message)
      return
    }
    await deleteMediaFile(photo.storage_path)
    await loadData()
  }

  const handleToggleAlbumPublish = async (album: GalleryAlbum) => {
    if (!supabase) return
    const { error: updError } = await supabase
      .from('gallery_albums')
      .update({ is_published: !album.is_published })
      .eq('id', album.id)
    if (updError) {
      setError(updError.message)
      return
    }
    await loadData()
  }

  const handleDeleteAlbum = async (album: GalleryAlbum) => {
    if (!supabase) return
    if (!window.confirm(`Delete album "${album.title}" and all its photos?`)) return
    for (const p of album.photos ?? []) {
      await deleteMediaFile(p.storage_path)
    }
    const { error: delError } = await supabase.from('gallery_albums').delete().eq('id', album.id)
    if (delError) {
      setError(delError.message)
      return
    }
    await loadData()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-sage-900">Event Photo Gallery</h1>
          <p className="mt-1 text-sm text-sage-600">
            Create event photo albums and upload multiple pictures for the public Gallery page.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreateForm(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-sage-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sage-900 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          New Album
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          {error}
        </div>
      )}

      {showCreateForm && (
        <form
          onSubmit={handleCreateAlbum}
          className="rounded-xl border border-cream-300 bg-white p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between border-b border-cream-200 pb-3">
            <h2 className="font-serif text-xl font-bold text-sage-900">Create Photo Album</h2>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="rounded-lg p-1.5 text-sage-500 hover:bg-cream-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-sage-800 mb-1">Album Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Vesak Mindfulness Retreat 2026"
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-sage-800 mb-1">Event Date</label>
              <input
                type="date"
                value={form.event_date}
                onChange={(e) => setForm({ ...form, event_date: e.target.value })}
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-sage-800 mb-1">
                Link to Event (optional)
              </label>
              <select
                value={form.event_id}
                onChange={(e) => setForm({ ...form, event_id: e.target.value })}
                className="w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              >
                <option value="">None</option>
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} ({ev.event_date})
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-sage-800 mb-1">Description</label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Short story or highlights from this event..."
                className="w-full rounded-lg border border-cream-300 px-3 py-2 text-sm text-sage-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex items-center gap-2">
              <input
                id="album-published"
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                className="h-4 w-4 accent-sage-800"
              />
              <label htmlFor="album-published" className="text-sm font-medium text-sage-800">
                Published (visible on the public Gallery page)
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="rounded-lg border border-cream-300 px-4 py-2 text-sm font-medium text-sage-700 hover:bg-cream-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-gold-500 px-5 py-2 text-sm font-semibold text-white hover:bg-gold-600 disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Creating...' : 'Create Album'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="rounded-xl border border-cream-300 bg-white p-10 text-center text-sm text-sage-500">
          Loading gallery albums...
        </div>
      ) : albums.length === 0 ? (
        <div className="rounded-xl border border-cream-300 bg-white p-12 text-center">
          <Images className="mx-auto h-10 w-10 text-sage-300 mb-3" />
          <p className="text-sm font-medium text-sage-700">No photo albums yet.</p>
          <p className="mt-1 text-xs text-sage-500">
            Create your first album to start uploading event photos.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Album List */}
          <div className="lg:col-span-4 space-y-2.5">
            {albums.map((album) => {
              const isSelected = album.id === selectedAlbum?.id
              return (
                <div
                  key={album.id}
                  onClick={() => setSelectedAlbumId(album.id)}
                  className={`rounded-xl border p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-gold-500 bg-white shadow-sm ring-1 ring-gold-400/40'
                      : 'border-cream-300 bg-white/70 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-serif text-base font-bold text-sage-900 truncate">
                        {album.title}
                      </h3>
                      <p className="text-xs text-sage-500 mt-0.5">
                        {album.event_date || 'No date'} • {album.photos?.length ?? 0} photos
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        album.is_published
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-sage-100 text-sage-600'
                      }`}
                    >
                      {album.is_published ? 'Live' : 'Draft'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Selected Album Photos */}
          {selectedAlbum && (
            <div className="lg:col-span-8 rounded-xl border border-cream-300 bg-white p-6 shadow-sm space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cream-200 pb-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-sage-900">
                    {selectedAlbum.title}
                  </h2>
                  {selectedAlbum.description && (
                    <p className="mt-1 text-sm text-sage-600">{selectedAlbum.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-gold-600 cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingCount > 0 ? `Uploading (${uploadingCount})...` : 'Upload Photos'}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      disabled={uploadingCount > 0}
                      onChange={(e) => {
                        void handleUploadPhotos(e.target.files)
                        e.target.value = ''
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => void handleToggleAlbumPublish(selectedAlbum)}
                    title={selectedAlbum.is_published ? 'Unpublish album' : 'Publish album'}
                    className="rounded-lg border border-cream-300 p-2 text-sage-600 hover:bg-cream-100 cursor-pointer"
                  >
                    {selectedAlbum.is_published ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteAlbum(selectedAlbum)}
                    title="Delete album"
                    className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {!selectedAlbum.photos || selectedAlbum.photos.length === 0 ? (
                <div className="rounded-lg border-2 border-dashed border-cream-300 p-10 text-center">
                  <Images className="mx-auto h-8 w-8 text-sage-300 mb-2" />
                  <p className="text-sm text-sage-600">
                    No photos in this album yet. Click <strong>Upload Photos</strong> to select one
                    or more images.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {selectedAlbum.photos.map((photo) => {
                    const isCover = selectedAlbum.cover_image_url === photo.image_url
                    return (
                      <div
                        key={photo.id}
                        className="group rounded-lg border border-cream-200 bg-cream-50/50 overflow-hidden flex flex-col"
                      >
                        <div className="relative aspect-[4/3] bg-sage-100">
                          <img
                            src={photo.image_url}
                            alt={photo.caption || selectedAlbum.title}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute top-2 right-2 flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => void handleSetCover(photo)}
                              title={isCover ? 'Album cover' : 'Set as album cover'}
                              className={`rounded-full p-1.5 shadow-sm cursor-pointer ${
                                isCover
                                  ? 'bg-gold-500 text-white'
                                  : 'bg-white/90 text-sage-700 hover:bg-white'
                              }`}
                            >
                              <Star className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeletePhoto(photo)}
                              title="Delete photo"
                              className="rounded-full bg-white/90 p-1.5 text-red-600 shadow-sm hover:bg-white cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="p-2">
                          <input
                            type="text"
                            defaultValue={photo.caption}
                            placeholder="Add caption..."
                            onBlur={(e) => void handleUpdateCaption(photo, e.target.value)}
                            className="w-full rounded border border-transparent bg-transparent px-1.5 py-1 text-xs text-sage-700 focus:border-cream-300 focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
