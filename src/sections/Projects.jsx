import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArchitecturalBackdrop } from '../components/Background/ArchitecturalBackdrop.jsx'
import { PROJECT_CATEGORIES, PROJECTS_DATA } from '../data/projects.js'
import { ProjectShowcase } from '../components/Projects/ProjectShowcase.jsx'

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')
  const shouldReduceMotion = useReducedMotion()

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS_DATA
    return PROJECTS_DATA.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-heading"
      className="relative w-full scroll-mt-16 overflow-hidden border-t border-slate-900/8 bg-[#E5E8EE] py-20 transition-colors duration-300 dark:border-white/10 dark:bg-[#090C12] md:py-28"
    >
      {/* Architectural geometric backdrop matching Hero and About */}
      <ArchitecturalBackdrop variant="projects" />

      <div className="relative z-10 mx-auto w-[calc(100%-2rem)] max-w-6xl px-2 md:px-7">
        {/* Section header & category filter bar */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl">
            <span className="block text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Estudo & Prática
            </span>

            <h2
              id="projetos-heading"
              className="font-sans mt-2 text-3xl leading-tight font-extrabold tracking-tight text-[#0D1017] dark:text-white sm:text-4xl"
            >
              Projetos
            </h2>

            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Projetos desenvolvidos para estudo, prática de novas tecnologias e
              aplicação de conceitos de arquitetura, APIs e interfaces.
            </p>
          </div>

          {/* Editorial underline category filter */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-900/12 dark:border-white/12 lg:flex-nowrap lg:self-end"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategory
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative cursor-pointer pb-2.5 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'text-[#0D1017] dark:text-white'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span>{category.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="projects-category-underline"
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
        </motion.div>

        {/* Project showcases */}
        <div className="mt-12 space-y-14 md:mt-16 md:space-y-20">
          {filteredProjects.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
