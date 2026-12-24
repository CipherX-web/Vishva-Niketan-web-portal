export type UserRole = 'admin' | 'management' | 'archivist' | 'viewer'

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  role: UserRole
  created_at: string
  updated_at: string
}

export interface CmsEvent {
  id: string
  title: string
  description: string
  event_date: string
  time_range: string
  location: string
  cover_image_url: string | null
  is_published: boolean
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface CmsProgramme {
  id: string
  title: string
  description: string
  icon: string
  image_url: string | null
  sort_order: number
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface GalleryAlbum {
  id: string
  title: string
  description: string
  event_date: string | null
  event_id: string | null
  cover_image_url: string | null
  is_published: boolean
  created_at: string
  updated_at: string
  photos?: GalleryPhoto[]
}

export interface GalleryPhoto {
  id: string
  album_id: string
  image_url: string
  storage_path: string | null
  caption: string
  sort_order: number
  created_at: string
}

export interface SiteMediaSlot {
  slot_key: string
  label: string
  page: string
  image_url: string | null
  storage_path: string | null
  alt_text: string
  updated_at: string
}

export const ADMIN_ROLES: readonly UserRole[] = ['admin', 'management', 'archivist']

export function isCmsAdminRole(role?: string | null): boolean {
  return Boolean(role && ADMIN_ROLES.includes(role as UserRole))
}
