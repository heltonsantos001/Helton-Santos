import { motion, useReducedMotion } from 'motion/react'
import { ArchitecturalBackdrop } from '../components/Background/ArchitecturalBackdrop.jsx'
import { EVENTS_DATA } from '../data/events.js'
import { EventsShowcase } from '../components/Events/EventsShowcase.jsx'

export function Events() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="eventos"
      aria-labelledby="eventos-heading"
      className="relative w-full scroll-mt-16 overflow-hidden border-t border-slate-900/8 bg-[#EAECEF] py-20 transition-colors duration-300 dark:border-white/10 dark:bg-[#0D1118] md:py-28"
    >
      {/* Architectural geometric backdrop matching Hero, About, and Projects */}
      <ArchitecturalBackdrop variant="events" />

      <div className="relative z-10 mx-auto w-[calc(100%-2rem)] max-w-6xl px-2 md:px-7">
        {/* Section header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-slate-800 dark:text-slate-300">
            Comunidade &amp; Tecnologia
          </span>

          <h2
            id="eventos-heading"
            className="font-sans mt-3 text-3xl leading-tight font-extrabold tracking-tight text-[#0D1017] dark:text-white sm:text-4xl"
          >
            Eventos de Tecnologia
          </h2>

          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Registros da minha participação em conferências, festivais e encontros
            da comunidade tech, acompanhando palestras e conexões na área de
            desenvolvimento e inovação.
          </p>
        </motion.div>

        {/* Featured spotlight + selector deck */}
        <div className="mt-12">
          <EventsShowcase events={EVENTS_DATA} />
        </div>
      </div>
    </section>
  )
}
