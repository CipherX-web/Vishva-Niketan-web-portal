import { useCallback, useEffect, useMemo, useState } from 'react'
import { Upload, RotateCcw, Image as ImageIcon } from 'lucide-react'
import { deleteMediaFile, supabase, uploadMediaFile } from '../../lib/supabase'
import { invalidateSiteMediaCache } from '../../hooks/useCmsData'
import { SITE_MEDIA_FALLBACKS, SITE_MEDIA_SLOTS } from '../../data/siteMediaSlots'
import type { SiteMediaSlot } from '../../types/cms'

export default function AdminSiteMediaPage() {
  const [slots, setSlots] = useState<SiteMediaSlot[]>([])
  const [existingDbKeys, setExistingDbKeys] = useState<Set<string>>(() => new Set())
  const [selectedPage, setSelectedPage] = useState<string>('All')
  const [loading, setLoading] = useState(true)
  const [busySlot, setBusySlot] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const loadSlots = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    const { data, error: fetchError } = await supabase.from('site_media').select('*')
    if (fetchError) {
      setError(fetchError.message)
      setLoading(false)
      return
    }

    const dbRows = (data as SiteMediaSlot[]) ?? []
    const dbMap = new Map<string, SiteMediaSlot>()
    for (const row of dbRows) {
      dbMap.set(row.slot_key, row)
    }

    const definedKeys = new Set<string>()
    const merged: SiteMediaSlot[] = SITE_MEDIA_SLOTS.map((def) => {
      definedKeys.add(def.slot_key)
      const existing = dbMap.get(def.slot_key)
      if (existing) {
        return existing
      }
      return {
        slot_key: def.slot_key,
        label: def.label,
        page: def.page,
        alt_text: def.alt_text,
        image_url: null,
        storage_path: null,
        updated_at: '',
      }
    })

    for (const row of dbRows) {
      if (!definedKeys.has(row.slot_key)) {
        merged.push(row)
      }
    }

    setExistingDbKeys(new Set(dbMap.keys()))
    setSlots(merged)
    setLoading(false)
  }, [])

  useEffect(() => {
    void loadSlots()
  }, [loadSlots])

  const pages = useMemo(() => {
    const uniquePages = Array.from(new Set(slots.map((slot) => slot.page)))
    return ['All', ...uniquePages]
  }, [slots])

  const filteredSlots = useMemo(() => {
    if (selectedPage === 'All') return slots
    return slots.filter((slot) => slot.page === selectedPage)
  }, [slots, selectedPage])

  const handleReplace = async (slot: SiteMediaSlot, file: File | undefined) => {
    if (!supabase || !file) return
    setBusySlot(slot.slot_key)
    setError(null)
    let uploadedPath: string | null = null
    try {
      const { publicUrl, storagePath } = await uploadMediaFile(file, 'site')
      uploadedPath = storagePath

      const { error: dbError } = existingDbKeys.has(slot.slot_key)
        ? await supabase
            .from('site_media')
            .update({ image_url: publicUrl, storage_path: storagePath })
            .eq('slot_key', slot.slot_key)
        : await supabase.from('site_media').upsert(
            {
              slot_key: slot.slot_key,
              label: slot.label,
              page: slot.page,
              alt_text: slot.alt_text,
              image_url: publicUrl,
              storage_path: storagePath,
            },
            { onConflict: 'slot_key' },
          )

      if (dbError) {
        await deleteMediaFile(uploadedPath)
        uploadedPath = null
        throw dbError
      }

      if (slot.storage_path) {
        await deleteMediaFile(slot.storage_path)
      }
      invalidateSiteMediaCache()
      await loadSlots()
    } catch (err) {
      if (uploadedPath) {
        await deleteMediaFile(uploadedPath)
      }
      setError(err instanceof Error ? err.message : 'Failed to update site image.')
    } finally {
      setBusySlot(null)
    }
  }

  const handleReset = async (slot: SiteMediaSlot) => {
    if (!supabase) return
    if (!window.confirm(`Reset "${slot.label}" back to the default image?`)) return
    setBusySlot(slot.slot_key)
    setError(null)
    try {
      const { error: updError } = await supabase
        .from('site_media')
        .update({ image_url: null, storage_path: null })
        .eq('slot_key', slot.slot_key)
      if (updError) throw updError
      if (slot.storage_path) {
        await deleteMediaFile(slot.storage_path)
      }
      invalidateSiteMediaCache()
      await loadSlots()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset site image.')
    } finally {
      setBusySlot(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-sage-900">Site & Page Images</h1>
        <p className="mt-1 text-sm text-sage-600">
          Replace key photos across the website. Unmodified slots automatically use the built-in
          default imagery (or initials avatars on the People page).
        </p>
      </div>

      {!loading && pages.length > 2 && (
        <div className="flex flex-wrap gap-2">
          {pages.map((page) => {
            const active = selectedPage === page
            return (
              <button
                key={page}
                type="button"
                onClick={() => setSelectedPage(page)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-sage-800 text-cream-50 shadow-sm'
                    : 'border border-cream-300 bg-white text-sage-700 hover:border-gold-400 hover:text-sage-900'
                }`}
              >
                {page}
              </button>
            )
          })}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-cream-300 bg-white p-10 text-center text-sm text-sage-500">
          Loading site image slots...
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredSlots.map((slot) => {
            const fallbackUrl = SITE_MEDIA_FALLBACKS[slot.slot_key] ?? null
            const previewUrl = slot.image_url || fallbackUrl
            const isBusy = busySlot === slot.slot_key
            const badgeText = slot.image_url
              ? 'Custom Image'
              : fallbackUrl
                ? 'Default Asset'
                : 'Initials Avatar'

            return (
              <div
                key={slot.slot_key}
                className="rounded-xl border border-cream-300 bg-white overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-sage-100">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt={slot.alt_text || slot.label}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-sage-400">
                      <ImageIcon className="h-10 w-10" />
                      <span className="text-xs font-medium text-sage-500">
                        No photo uploaded yet
                      </span>
                    </div>
                  )}
                  <span
                    className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm ${
                      slot.image_url ? 'bg-gold-500 text-white' : 'bg-white/90 text-sage-700'
                    }`}
                  >
                    {badgeText}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gold-600">
                      {slot.page} Page • <code className="font-mono">{slot.slot_key}</code>
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-bold text-sage-900">
                      {slot.label}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="inline-flex items-center gap-2 rounded-lg bg-sage-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sage-900 cursor-pointer">
                      <Upload className="h-3.5 w-3.5" />
                      {isBusy ? 'Updating...' : 'Replace Image'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={isBusy}
                        onChange={(e) => {
                          void handleReplace(slot, e.target.files?.[0])
                          e.target.value = ''
                        }}
                      />
                    </label>

                    {slot.image_url && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleReset(slot)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cream-300 px-3 py-2 text-xs font-semibold text-sage-700 hover:bg-cream-100 disabled:opacity-60 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset to Default
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
