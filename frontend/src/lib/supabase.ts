import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseKey =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

export const MEDIA_BUCKET = 'media'

export async function uploadMediaFile(
  file: File,
  folder: 'events' | 'programmes' | 'gallery' | 'site',
): Promise<{ publicUrl: string; storagePath: string }> {
  if (!supabase) {
    throw new Error('Supabase is not configured.')
  }

  const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg'
  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`
  const storagePath = `${folder}/${uniqueName}`

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(storagePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    })

  if (uploadError) {
    throw uploadError
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath)
  return {
    publicUrl: data.publicUrl,
    storagePath,
  }
}

export async function deleteMediaFile(storagePath: string | null | undefined): Promise<void> {
  if (!supabase || !storagePath) return
  await supabase.storage.from(MEDIA_BUCKET).remove([storagePath])
}
