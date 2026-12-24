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

export function useSiteMediaMap() {
  const [mediaMap, setMediaMap] = useState<Record<string, SiteMediaSlot>>({})
  const [loading, setLoading] = useState(Boolean(supabase))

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
