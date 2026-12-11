import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react'

const INFO_TABS = [
  { id: 'context', label: 'Contexto' },
  { id: 'architecture', label: 'Arquitetura' },
  { id: 'deliverables', label: 'Entregas' },
]

const DEFAULT_LOREM_INFO =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

const IMAGE_SLIDE_VARIANTS = {
  enter: ({ dir, reduce }) =>
    reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 32 : -32, scale: 0.99 },
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: ({ dir, reduce }) =>
    reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -32 : 32, scale: 0.99 },
}

/**
 * Clean architectural showcase placed on the left side of each project.
 * Renders the project preview (or light skeleton) and editorial detail tabs.
 */
export function ProjectInfoShowcase({ project }) {
  const [activeTab, setActiveTab] = useState('context')
  const [imageState, setImageState] = useState({ index: 0, direction: 1 })
  const shouldReduceMotion = useReducedMotion()

  const infoMap = project.moreInfo ?? {}
  const activeText = infoMap[activeTab] || DEFAULT_LOREM_INFO
  const pulseClass = shouldReduceMotion ? '' : 'animate-pulse'

  const galleryImages =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images.map((item) =>
          typeof item === 'string' ? { src: item, alt: project.title } : item,
        )
      : project.imageUrl
        ? [{ src: project.imageUrl, alt: project.title }]
        : []

  const safeImageIndex = imageState.index < galleryImages.length ? imageState.index : 0
  const currentImage = galleryImages[safeImageIndex]
  const hasMultipleImages = galleryImages.length > 1
  const imageFitClass =
    project.imageFit === 'contain' ? 'object-contain' : 'object-cover object-top'

  const handlePrevImage = () => {
    setImageState((prev) => ({
      index: (prev.index - 1 + galleryImages.length) % galleryImages.length,
      direction: -1,
    }))
  }

  const handleNextImage = () => {
    setImageState((prev) => ({
      index: (prev.index + 1) % galleryImages.length,
      direction: 1,
    }))
  }

  const handleSelectImage = (idx) => {
    setImageState((prev) => ({
      index: idx,
      direction: idx >= prev.index ? 1 : -1,
    }))
  }

  return (
    <div className="flex h-full flex-col justify-between border-b border-slate-900/10 pb-5 transition-colors duration-300 dark:border-white/10 lg:rounded-xl lg:border lg:border-slate-900/10 lg:bg-white lg:p-5 lg:shadow-[0_6px_20px_rgba(15,23,42,0.04)] lg:dark:border-white/10 lg:dark:bg-[#111620] lg:dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
      <div>
        {/* Project cover photo or clean light image skeleton */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-900/10 bg-[#F1F4F8] dark:border-white/10 dark:bg-[#0B0E14]">
          {currentImage ? (
            <>
              <AnimatePresence
                initial={false}
                custom={{ dir: imageState.direction, reduce: Boolean(shouldReduceMotion) }}
              >
                <motion.img
                  key={currentImage.src}
                  src={currentImage.src}
                  alt={currentImage.alt || project.title}
                  custom={{ dir: imageState.direction, reduce: Boolean(shouldReduceMotion) }}
                  variants={IMAGE_SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: shouldReduceMotion ? 0.12 : 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`absolute inset-0 h-full w-full ${imageFitClass}`}
                />
              </AnimatePresence>
              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Imagem anterior do projeto"
                    className="absolute top-1/2 left-2.5 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0D1017]/70 text-white backdrop-blur-xs transition-colors hover:bg-[#0D1017]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Próxima imagem do projeto"
                    className="absolute top-1/2 right-2.5 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0D1017]/70 text-white backdrop-blur-xs transition-colors hover:bg-[#0D1017]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-[#0D1017]/70 px-2.5 py-1 backdrop-blur-xs">
                    {galleryImages.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => handleSelectImage(idx)}
                        aria-label={`Ver imagem ${idx + 1} de ${galleryImages.length}`}
                        aria-pressed={idx === safeImageIndex}
                        className={`h-1.5 cursor-pointer rounded-full transition-all ${
                          idx === safeImageIndex
                            ? 'w-4 bg-white'
                            : 'w-1.5 bg-white/45 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div
              aria-label="Esqueleto de imagem do projeto"
              className="flex h-full w-full flex-col justify-between p-4 sm:p-5"
            >
              {/* Top wireframe skeleton header */}
              <div className="flex items-center justify-between gap-3">
                <div className={`h-2.5 w-24 rounded-sm bg-slate-300/75 dark:bg-white/10 ${pulseClass}`} />
                <div className="flex items-center gap-1.5">
                  <span className={`h-2 w-10 rounded-sm bg-slate-300/75 dark:bg-white/10 ${pulseClass}`} />
                  <span className={`h-2 w-2 rounded-sm bg-slate-300/75 dark:bg-white/10 ${pulseClass}`} />
                </div>
              </div>

              {/* Center media icon */}
              <div className="flex flex-col items-center justify-center gap-2 py-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-slate-400 dark:border-white/10 dark:bg-[#151B26] dark:text-slate-500">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                  Imagem do projeto
                </span>
              </div>

              {/* Bottom wireframe skeleton cards */}
              <div className="grid grid-cols-3 gap-2">
                <div className={`h-7 rounded-md bg-white/80 dark:bg-white/[0.06] ${pulseClass}`} />
                <div className={`h-7 rounded-md bg-white/80 dark:bg-white/[0.06] ${pulseClass}`} />
                <div className={`h-7 rounded-md bg-white/80 dark:bg-white/[0.06] ${pulseClass}`} />
              </div>
            </div>
          )}
        </div>

        {/* Editorial detail tabs */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 dark:border-white/10">
            <div
              role="tablist"
              aria-label={`Detalhes do projeto ${project.title}`}
              className="flex items-center gap-5"
            >
              {INFO_TABS.map((tab) => {
                const isSelected = tab.id === activeTab
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative cursor-pointer pb-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                      isSelected
                        ? 'text-[#0D1017] dark:text-white'
                        : 'text-slate-400 hover:text-slate-800 dark:text-slate-500 dark:hover:text-slate-200'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isSelected && (
                      <motion.span
                        layoutId={`project-info-tab-${project.id}`}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute right-0 -bottom-px left-0 h-0.5 bg-[#0D1017] dark:bg-white"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-3.5 min-h-[72px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeTab}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: 'easeOut' }}
                className="text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {activeText}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Inline metadata footer */}
      <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-900/8 pt-3 text-xs font-medium text-slate-500 dark:border-white/10 dark:text-slate-400">
        {Array.isArray(project.meta) && project.meta.length > 0 ? (
          project.meta.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-2.5">
              {idx > 0 && (
                <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                  /
                </span>
              )}
              <span className={idx === 0 ? 'font-semibold text-slate-700 dark:text-slate-200' : undefined}>
                {item}
              </span>
            </span>
          ))
        ) : (
          <>
            <span className={`h-2 w-16 rounded-sm bg-slate-200 dark:bg-white/10 ${pulseClass}`} />
            <span className={`h-2 w-24 rounded-sm bg-slate-200/80 dark:bg-white/10 ${pulseClass}`} />
            <span className={`h-2 w-14 rounded-sm bg-slate-200 dark:bg-white/10 ${pulseClass}`} />
          </>
        )}
      </div>
    </div>
  )
}
