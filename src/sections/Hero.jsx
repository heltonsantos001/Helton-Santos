import { motion } from 'motion/react'
import heltonHero from '../assets/helton-hero.png'
import { ArchitecturalBackdrop } from '../components/Background/ArchitecturalBackdrop.jsx'
import { SpotlightPortrait } from '../components/SpotlightPortrait/SpotlightPortrait.jsx'

export function Hero() {
  return (
    <section
      id="inicio"
      aria-label="Apresentação de Helton Santos"
      className="relative flex h-[76svh] min-h-[520px] w-full flex-col items-center justify-between overflow-hidden bg-[#E5E8EE] pt-22 pb-5 transition-colors duration-300 dark:bg-[#090C12] sm:h-[82svh] md:h-[100svh] md:min-h-[640px] md:pt-28 md:pb-9"
    >
      {/* Studio radial lighting & architectural geometric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_54%,rgba(255,255,255,0.8)_0%,rgba(229,232,238,0.45)_46%,rgba(213,218,227,0.88)_100%)] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden bg-[radial-gradient(circle_at_50%_54%,rgba(30,41,59,0.45)_0%,rgba(13,16,23,0.72)_50%,rgba(6,8,13,0.96)_100%)] dark:block"
      />
      <ArchitecturalBackdrop variant="hero" />

      {/* Editorial role & tagline row aligned directly beneath the navbar edges */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-30 mx-auto w-[calc(100%-2rem)] max-w-6xl px-2 md:mt-2 md:px-7"
      >
        <div className="flex flex-col items-center gap-1 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:text-left">
          <p className="text-[clamp(8.5px,2.55vw,11px)] font-bold uppercase tracking-[0.06em] whitespace-nowrap text-slate-800 dark:text-slate-200 sm:text-xs sm:tracking-[0.16em]">
            Computer Engineering Student & Developer
          </p>
          <p className="text-[11px] font-medium whitespace-nowrap text-slate-600 dark:text-slate-400 sm:text-sm lg:text-right">
            Construindo experiências através da tecnologia.
          </p>
        </div>
      </motion.div>

      {/* Giant name layered behind the portrait, raised and tucked slightly behind */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.08, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 bottom-[29svh] z-10 flex justify-center px-2 sm:bottom-[31svh] md:bottom-[36svh] md:px-4 lg:bottom-[38svh]"
      >
        <h1
          aria-label="Helton Santos"
          className="font-display flex w-full max-w-[1440px] flex-row items-center justify-center gap-[clamp(5.25rem,27vw,10.5rem)] text-center text-[clamp(1.65rem,8.8vw,3.75rem)] leading-[0.86] tracking-[0.02em] whitespace-nowrap text-[#0D1017] uppercase select-none dark:text-white/95 md:gap-[clamp(6.5rem,12.5vw,11.5rem)] md:text-[clamp(3.75rem,10.8vw,10rem)]"
        >
          <span>HELTON</span>
          <span className="translate-x-3 sm:translate-x-4 md:translate-x-0">SANTOS</span>
        </h1>
      </motion.div>

      {/* Foreground cutout portrait positioned higher and larger like Reference 1 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.14, ease: 'easeOut' }}
        className="pointer-events-none absolute bottom-0 left-1/2 z-20 flex -translate-x-[53.5%] items-end justify-center"
      >
        <SpotlightPortrait
          src={heltonHero}
          alt="Retrato de Helton Santos"
          imgClassName="h-[56svh] max-h-[920px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_18px_36px_rgba(15,23,42,0.16)] sm:h-[62svh] md:h-[86svh] lg:h-[94svh]"
        />
      </motion.div>

      {/* Bottom editorial footer strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-30 mt-auto flex w-full max-w-[1440px] items-center justify-start px-5 md:px-12"
      >
        <span className="rounded-full border border-slate-900/10 bg-white/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-800 shadow-sm backdrop-blur-md dark:border-white/12 dark:bg-[#0D1017]/85 dark:text-slate-200 sm:text-xs md:rounded-none md:border-transparent md:bg-transparent md:p-0 md:text-slate-700 md:shadow-none md:backdrop-blur-none md:dark:border-transparent md:dark:bg-transparent md:dark:text-slate-400">
          Desenvolvimento & Tecnologia
        </span>
      </motion.div>
    </section>
  )
}
