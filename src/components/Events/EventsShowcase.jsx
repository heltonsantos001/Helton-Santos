import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Maximize2,
} from 'lucide-react'
import { EventCard } from './EventCard.jsx'
import { EventGalleryModal } from './EventGalleryModal.jsx'

function normalizeEventPhotos(event) {
  const fallbackTitle = event.title || 'Evento de Tecnologia'
  if (Array.isArray(event.images) && event.images.length > 0) {
    return event.images
      .filter(Boolean)
      .map((item, idx) =>
        typeof item === 'string'
          ? { src: item, alt: `${fallbackTitle} — foto ${idx + 1}` }
          : {
              src: item.src,
              alt: item.alt || `${fallbackTitle} — foto ${idx + 1}`,
            },
      )
      .filter((item) => Boolean(item.src))
  }

  if (event.imageUrl) {
    return [{ src: event.imageUrl, alt: fallbackTitle }]
  }

  return []
}

/**
 * Interactive light editorial spotlight paired with a selector deck for browsing
 * technology events and their full photo galleries.
 */
export function EventsShowcase({ events }) {
  const shouldReduceMotion = useReducedMotion()
  const [activeEventIndex, setActiveEventIndex] = useState(0)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)

  const spotlightRef = useRef(null)
  const stripRef = useRef(null)
  const touchStartXRef = useRef(null)

  const eventsWithPhotos = useMemo(
    () =>
      events.map((event) => ({
        event,
        photos: normalizeEventPhotos(event),
      })),
    [events],
  )

  const currentEntry = eventsWithPhotos[activeEventIndex] ?? eventsWithPhotos[0]
  const activeEvent = currentEntry?.event
  const photos = useMemo(() => currentEntry?.photos ?? [], [currentEntry])
  const safePhotoIndex = activePhotoIndex < photos.length ? activePhotoIndex : 0
  const currentPhoto = photos[safePhotoIndex]
  const hasMultiplePhotos = photos.length > 1

  // Keep the active thumbnail centered inside the horizontal strip when changing photos
  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const activeThumb = strip.children[safePhotoIndex]
    if (!activeThumb) return

    const stripRect = strip.getBoundingClientRect()
    const thumbRect = activeThumb.getBoundingClientRect()
    const offset =
      thumbRect.left - stripRect.left - (stripRect.width - thumbRect.width) / 2

    strip.scrollTo({
      left: strip.scrollLeft + offset,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }, [safePhotoIndex, activeEventIndex, shouldReduceMotion])

  if (!currentEntry || !activeEvent) return null

  const handleSelectEvent = (index, scrollIntoView = false) => {
    setActiveEventIndex(index)
    setActivePhotoIndex(0)

    if (scrollIntoView && spotlightRef.current) {
      const rect = spotlightRef.current.getBoundingClientRect()
      if (rect.top < 88 || rect.top > window.innerHeight * 0.75) {
        const targetTop = Math.max(0, window.scrollY + rect.top - 96)
        window.scrollTo({
          top: targetTop,
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
        })
      }
    }
  }

  const handlePrevEvent = () => {
    const nextIdx = (activeEventIndex - 1 + events.length) % events.length
    handleSelectEvent(nextIdx)
  }

  const handleNextEvent = () => {
    const nextIdx = (activeEventIndex + 1) % events.length
    handleSelectEvent(nextIdx)
  }

  const handlePrevPhoto = (e) => {
    e?.stopPropagation()
    setActivePhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  const handleNextPhoto = (e) => {
    e?.stopPropagation()
    setActivePhotoIndex((prev) => (prev + 1) % photos.length)
  }

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || !hasMultiplePhotos) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current
    const diff = touchStartXRef.current - endX
    touchStartXRef.current = null
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNextPhoto()
      else handlePrevPhoto()
    }
  }

  return (
    <>
      <div className="space-y-5">
        {/* Featured light spotlight stage */}
        <motion.div
          ref={spotlightRef}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl border border-slate-900/10 bg-white text-[#0D1017] shadow-[0_18px_48px_rgba(15,23,42,0.06)] transition-colors duration-300 dark:border-white/10 dark:bg-[#121722] dark:text-white dark:shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Interactive photo gallery viewport */}
            <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-6 lg:pr-3">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-900/10 bg-[#F1F4F8] dark:border-white/10 dark:bg-[#090C12] sm:aspect-[16/11] lg:h-[380px] lg:aspect-auto"
              >
                <AnimatePresence mode="wait">
                  {currentPhoto && (
                    <motion.div
                      key={currentPhoto.src}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
                      className="relative h-full w-full"
                    >
                      <button
                        type="button"
                        onClick={() => setIsGalleryOpen(true)}
                        aria-label={`Ampliar foto ${safePhotoIndex + 1} de ${photos.length} do evento ${activeEvent.title}`}
                        className="group relative block h-full w-full cursor-zoom-in overflow-hidden"
                      >
                        <img
                          src={currentPhoto.src}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl"
                        />
                        <img
                          src={currentPhoto.src}
                          alt={currentPhoto.alt}
                          className="relative z-10 h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Top counter & fullscreen trigger */}
                <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/90 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#0D1017] shadow-xs backdrop-blur-md dark:border-white/15 dark:bg-black/65 dark:text-white">
                    <Images className="h-3.5 w-3.5 text-slate-600 dark:text-slate-300" aria-hidden="true" />
                    {safePhotoIndex + 1} / {photos.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsGalleryOpen(true)}
                    aria-label="Abrir galeria em tela cheia"
                    className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-[#0D1017] shadow-xs backdrop-blur-md transition-colors hover:bg-[#0D1017] hover:text-white dark:border-white/15 dark:bg-black/65 dark:text-white dark:hover:bg-white dark:hover:text-[#0D1017]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Inline photo navigation arrows */}
                {hasMultiplePhotos && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevPhoto}
                      aria-label="Foto anterior do evento"
                      className="absolute top-1/2 left-3 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-[#0D1017] shadow-xs backdrop-blur-md transition-colors hover:bg-[#0D1017] hover:text-white dark:border-white/15 dark:bg-black/65 dark:text-white dark:hover:bg-white dark:hover:text-[#0D1017]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPhoto}
                      aria-label="Próxima foto do evento"
                      className="absolute top-1/2 right-3 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-[#0D1017] shadow-xs backdrop-blur-md transition-colors hover:bg-[#0D1017] hover:text-white dark:border-white/15 dark:bg-black/65 dark:text-white dark:hover:bg-white dark:hover:text-[#0D1017]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Light thumbnail strip */}
              {hasMultiplePhotos && (
                <div
                  ref={stripRef}
                  aria-label="Miniaturas das fotos do evento"
                  className="scrollbar-delicate mt-3 flex gap-2 overflow-x-auto overscroll-x-contain pb-1.5"
                >
                  {photos.map((photo, idx) => {
                    const isSelected = idx === safePhotoIndex
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        aria-label={`Ver foto ${idx + 1} de ${photos.length}`}
                        aria-current={isSelected ? 'true' : undefined}
                        className={`h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                          isSelected
                            ? 'border-[#0D1017] opacity-100 shadow-xs dark:border-white'
                            : 'border-slate-900/10 opacity-55 hover:opacity-95 dark:border-white/10'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Right: Editorial details & event controls */}
            <div className="flex flex-col justify-between p-6 pt-2 sm:p-8 lg:col-span-6 lg:py-8 lg:pl-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEvent.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: 'easeOut' }}
                  className="space-y-5"
                >
                  {/* Tag eyebrow */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      {activeEvent.tag}
                    </span>
                  </div>

                  {/* Event title */}
                  <h3 className="font-sans text-2xl leading-tight font-extrabold tracking-tight text-[#0D1017] dark:text-white sm:text-3xl">
                    {activeEvent.title}
                  </h3>

                  {/* Metadata pills */}
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    {activeEvent.date && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-[#F7F9FB] px-3 py-1.5 font-medium dark:border-white/10 dark:bg-white/[0.04]">
                        <Calendar className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                        {activeEvent.date}
                      </span>
                    )}
                    {activeEvent.location && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-[#F7F9FB] px-3 py-1.5 font-medium dark:border-white/10 dark:bg-white/[0.04]">
                        <MapPin className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                        {activeEvent.location}
                      </span>
                    )}
                  </div>

                  <div className="h-px bg-slate-900/10 dark:bg-white/10" aria-hidden="true" />

                  {/* Description */}
                  <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {activeEvent.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Bottom CTA & event stepper */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setIsGalleryOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D1017] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-[#0D1017] dark:hover:bg-slate-200 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs sm:font-bold sm:tracking-[0.12em]"
                >
                  <Images className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>
                    Explorar galeria{' '}
                    <span className="sm:hidden">({photos.length})</span>
                    <span className="hidden sm:inline">({photos.length} fotos)</span>
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevEvent}
                    aria-label="Evento anterior"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-900/12 bg-[#F7F9FB] text-[#0D1017] transition-colors hover:bg-[#0D1017] hover:text-white dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white dark:hover:text-[#0D1017]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextEvent}
                    aria-label="Próximo evento"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-900/12 bg-[#F7F9FB] text-[#0D1017] transition-colors hover:bg-[#0D1017] hover:text-white dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white dark:hover:text-[#0D1017]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Selector deck for switching active event */}
        <div
          aria-label="Selecionar evento de tecnologia"
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {eventsWithPhotos.map(({ event, photos: eventPhotos }, index) => (
            <EventCard
              key={event.id}
              event={event}
              coverPhoto={eventPhotos[0]}
              isActive={index === activeEventIndex}
              onSelect={() => handleSelectEvent(index, true)}
            />
          ))}
        </div>
      </div>

      <EventGalleryModal
        isOpen={isGalleryOpen}
        title={activeEvent.title}
        photos={photos}
        activeIndex={safePhotoIndex}
        onSelectIndex={setActivePhotoIndex}
        onClose={() => setIsGalleryOpen(false)}
      />
    </>
  )
}
