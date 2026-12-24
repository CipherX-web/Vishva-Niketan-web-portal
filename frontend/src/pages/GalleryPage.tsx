import { useEffect, useState } from 'react'
import { Calendar, ChevronLeft, ChevronRight, Images, X } from 'lucide-react'
import PageHero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { usePublishedGalleryAlbums } from '../hooks/useCmsData'
import type { GalleryAlbum } from '../types/cms'

export default function GalleryPage() {
  const { albums, loading } = usePublishedGalleryAlbums()
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const activeAlbum: GalleryAlbum | null =
    albums.find((a) => a.id === activeAlbumId) ?? albums[0] ?? null
  const activePhotos = activeAlbum?.photos ?? []

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null || activePhotos.length === 0 ? null : (prev + 1) % activePhotos.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null || activePhotos.length === 0
            ? null
            : (prev - 1 + activePhotos.length) % activePhotos.length,
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, activePhotos.length])

  return (
    <>
      <PageHero
        title="Event Photo Gallery"
        subtitle="Moments of stillness, community, and shared peace captured across our retreats and gatherings."
      />

      <section className="py-20 bg-cream-50 min-h-[50vh]">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            label="Moments in Peace"
            title="Retreats & Event Albums"
            description="Explore photographs from meditation retreats, youth programmes, and special gatherings at Vishva Niketan."
          />

          {loading ? (
            <div className="py-16 text-center text-sm text-sage-500">Loading gallery...</div>
          ) : albums.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-cream-300 bg-white p-12 text-center shadow-sm">
              <Images className="mx-auto h-12 w-12 text-sage-300 mb-4" />
              <h3 className="font-serif text-2xl font-semibold text-sage-900">
                Gallery Albums Coming Soon
              </h3>
              <p className="mt-2 text-sm text-sage-600">
                Photographs from our upcoming retreats and community programmes will be published
                here soon.
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Album Selector Grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {albums.map((album) => {
                  const isSelected = activeAlbum?.id === album.id
                  const cover = album.cover_image_url || album.photos?.[0]?.image_url
                  return (
                    <button
                      key={album.id}
                      type="button"
                      onClick={() => {
                        setActiveAlbumId(album.id)
                        setLightboxIndex(null)
                      }}
                      className={`group text-left rounded-2xl border overflow-hidden bg-white transition-all cursor-pointer ${
                        isSelected
                          ? 'border-gold-500 shadow-md ring-2 ring-gold-400/30'
                          : 'border-cream-300 hover:border-sage-300 hover:shadow-md'
                      }`}
                    >
                      <div className="relative aspect-[16/10] bg-sage-100 overflow-hidden">
                        {cover ? (
                          <img
                            src={cover}
                            alt={album.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-sage-300">
                            <Images className="h-10 w-10" />
                          </div>
                        )}
                        <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          {album.photos?.length ?? 0} photos
                        </span>
                      </div>
                      <div className="p-5">
                        {album.event_date && (
                          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-600">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(`${album.event_date}T00:00:00`).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        )}
                        <h3 className="mt-1 font-serif text-xl font-bold text-sage-900">
                          {album.title}
                        </h3>
                        {album.description && (
                          <p className="mt-1.5 text-sm text-sage-600 line-clamp-2">
                            {album.description}
                          </p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Active Album Photo Grid */}
              {activeAlbum && (
                <div className="rounded-2xl border border-cream-300 bg-white p-6 sm:p-8 shadow-sm">
                  <div className="mb-6 border-b border-cream-200 pb-4">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-sage-900">
                      {activeAlbum.title}
                    </h3>
                    {activeAlbum.description && (
                      <p className="mt-1 text-sm text-sage-600">{activeAlbum.description}</p>
                    )}
                  </div>

                  {activePhotos.length === 0 ? (
                    <p className="py-8 text-center text-sm text-sage-500">
                      No photographs have been uploaded to this album yet.
                    </p>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {activePhotos.map((photo, idx) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-sage-100 focus:outline-none focus:ring-2 focus:ring-gold-500 cursor-pointer"
                        >
                          <img
                            src={photo.image_url}
                            alt={photo.caption || activeAlbum.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          {photo.caption && (
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 py-2 text-left text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                              {photo.caption}
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && activePhotos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          {activePhotos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex((lightboxIndex - 1 + activePhotos.length) % activePhotos.length)
                }}
                className="absolute left-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex((lightboxIndex + 1) % activePhotos.length)
                }}
                className="absolute right-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-h-[85vh] max-w-5xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhotos[lightboxIndex].image_url}
              alt={activePhotos[lightboxIndex].caption || activeAlbum?.title || 'Gallery photo'}
              className="max-h-[78vh] w-auto rounded-lg object-contain shadow-2xl"
            />
            {activePhotos[lightboxIndex].caption && (
              <p className="mt-3 text-center text-sm text-cream-100">
                {activePhotos[lightboxIndex].caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
