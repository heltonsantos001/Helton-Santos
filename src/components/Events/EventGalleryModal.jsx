import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/**
 * Full-screen lightbox modal for browsing all photos of a single event.
 */
export function EventGalleryModal({
  isOpen,
  title,
  photos,
  activeIndex,
  onSelectIndex,
  onClose,
}) {
  const shouldReduceMotion = useReducedMotion()
  const stripRef = useRef(null)
  const total = photos.length
  const current = photos[activeIndex] ?? photos[0]

  useEffect(() => {
    if (!isOpen) return
    const strip = stripRef.current
    if (!strip) return
    const activeThumb = strip.children[activeIndex]
    if (!activeThumb) return

    const stripRect = strip.getBoundingClientRect()
    const thumbRect = activeThumb.getBoundingClientRect()
    const offset =
      thumbRect.left - stripRect.left - (stripRect.width - thumbRect.width) / 2

    strip.scrollTo({
      left: strip.scrollLeft + offset,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }, [isOpen, activeIndex, shouldReduceMotion])

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onSelectIndex((activeIndex - 1 + total) % total)
      } else if (event.key === 'ArrowRight' && total > 1) {
        onSelectIndex((activeIndex + 1) % total)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, activeIndex, total, onSelectIndex, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria de fotos: ${title}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-slate-950/90 p-4 backdrop-blur-md sm:p-6"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 text-white"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
                Foto {activeIndex + 1} de {total}
              </p>
              <h3 className="truncate text-sm font-semibold text-white sm:text-base">
                {title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar galeria"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main photo viewport */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-4 flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center"
          >
            {total > 1 && (
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + total) % total)}
                aria-label="Foto anterior"
                className="absolute left-1 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white transition-colors hover:bg-slate-900 sm:left-3 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[70svh] max-w-full rounded-2xl object-contain shadow-2xl"
            />

            {total > 1 && (
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % total)}
                aria-label="Próxima foto"
                className="absolute right-1 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white transition-colors hover:bg-slate-900 sm:right-3 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Thumbnail strip */}
          {total > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-5xl flex-col items-center"
            >
              <div
                ref={stripRef}
                className="scrollbar-delicate-dark flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-1.5"
              >
                {photos.map((photo, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => onSelectIndex(idx)}
                      aria-label={`Selecionar foto ${idx + 1}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`h-12 w-12 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        isActive
                          ? 'border-white opacity-100 scale-105'
                          : 'border-transparent opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
