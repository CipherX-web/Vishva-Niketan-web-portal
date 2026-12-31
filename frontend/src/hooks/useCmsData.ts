import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { CmsEvent, CmsProgramme, GalleryAlbum, SiteMediaSlot } from '../types/cms'

export function usePublishedEvents() {
  const [events, setEvents] = useState<CmsEvent[]>([])
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let cancelled = false

    supabase
      .from('events')
      .select('*')
      .eq('is_published', true)
      .order('event_date', { ascending: true })
      .then(({ data, error }) => {
        if (!cancelled && !error && data) {
          setEvents(data as CmsEvent[])
        }
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { events, loading }
}

export function usePublishedProgrammes() {
  const [programmes, setProgrammes] = useState<CmsProgramme[]>([])
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let cancelled = false

    supabase
      .from('programmes')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!cancelled && !error && data) {
          setProgrammes(data as CmsProgramme[])
        }
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { programmes, loading }
}

const SITE_MEDIA_CACHE_KEY = 'vn_site_media_cache_v1'
let cachedSiteMediaMap: Record<string, SiteMediaSlot> | null = null

function readCachedSiteMedia(): Record<string, SiteMediaSlot> | null {
  if (cachedSiteMediaMap) return cachedSiteMediaMap
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(SITE_MEDIA_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Record<string, SiteMediaSlot>
    if (parsed && typeof parsed === 'object') {
      cachedSiteMediaMap = parsed
      return parsed
    }
  } catch {
    // Ignore storage access or parse errors
  }
  return null
}

function writeCachedSiteMedia(map: Record<string, SiteMediaSlot>): void {
  cachedSiteMediaMap = map
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(SITE_MEDIA_CACHE_KEY, JSON.stringify(map))
  } catch {
    // Ignore storage access errors
  }
}

export function invalidateSiteMediaCache(): void {
  cachedSiteMediaMap = null
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.removeItem(SITE_MEDIA_CACHE_KEY)
  } catch {
    // Ignore storage access errors
  }
}

export function useSiteMediaMap() {
  const [mediaMap, setMediaMap] = useState<Record<string, SiteMediaSlot>>(
    () => readCachedSiteMedia() ?? {},
  )
  const [loading, setLoading] = useState<boolean>(
    () => Boolean(supabase) && !readCachedSiteMedia(),
  )

  useEffect(() => {
    if (!supabase) return
    let cancelled = false

    supabase
      .from('site_media')
      .select('*')
      .then(({ data, error }) => {
        if (!cancelled && !error && data) {
          const map: Record<string, SiteMediaSlot> = {}
          for (const row of data as SiteMediaSlot[]) {
            map[row.slot_key] = row
          }
          writeCachedSiteMedia(map)
          setMediaMap(map)
        }
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { mediaMap, loading }
}

export function usePublishedGalleryAlbums() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([])
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let cancelled = false

    supabase
      .from('gallery_albums')
      .select('*, photos:gallery_photos(*)')
      .eq('is_published', true)
      .order('event_date', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!cancelled && !error && data) {
          const sorted = (data as GalleryAlbum[]).map((album) => ({
            ...album,
            photos: [...(album.photos ?? [])].sort((a, b) => a.sort_order - b.sort_order),
          }))
          setAlbums(sorted)
        }
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { albums, loading }
}
