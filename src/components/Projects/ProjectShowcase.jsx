import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { TechIcon } from '../SpotlightPortrait/techIcons.jsx'
import { ProjectInfoShowcase } from './ProjectInfoShowcase.jsx'

const LOREM_TITLE = 'Lorem Ipsum Projeto'
const LOREM_SUMMARY =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

/**
 * Two-column project showcase pairing the left-side visual preview + extra info
 * with the editorial title, summary, highlights, stack badges, and conditional links.
 */
export function ProjectShowcase({ project, index }) {
  const shouldReduceMotion = useReducedMotion()
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)
  const title = project.title || LOREM_TITLE
  const summary = project.summary || LOREM_SUMMARY

  return (
    <motion.article
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.08, 0.2),
        ease: 'easeOut',
      }}
      className="grid grid-cols-1 items-stretch gap-5 rounded-2xl border border-slate-900/10 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition-colors duration-300 dark:border-white/10 dark:bg-[#111620] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:p-5 lg:grid-cols-12 lg:gap-10 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:dark:border-0 lg:dark:bg-transparent lg:dark:shadow-none"
    >
      {/* Left column: Visual preview & project details */}
      <div className="lg:col-span-6">
        <ProjectInfoShowcase project={project} />
      </div>

      {/* Right column: Editorial title, summary, highlights & stack */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-6">
        <div className="space-y-5">
          <div className="border-b border-slate-900/10 pb-5 dark:border-white/10">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              {project.categoryLabel}
            </span>

            <h3 className="font-sans mt-2 text-2xl leading-tight font-extrabold tracking-tight text-[#0D1017] dark:text-white sm:text-3xl">
              {title}
            </h3>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {summary}
          </p>

          <div className="space-y-2.5">
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-800 dark:text-slate-200">
              Arquitetura & Entrega
            </span>

            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4 pt-1">
          <div className="flex flex-wrap gap-2">
            {project.techs.map((tech) => (
              <div
                key={tech.id}
                className="inline-flex items-center gap-2 rounded-md border border-slate-900/12 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-white/12 dark:bg-[#141923] dark:text-slate-200"
              >
                <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center dark:h-4.5 dark:w-4.5 dark:rounded-[4px] dark:bg-white/95 dark:p-0.5">
                  <TechIcon id={tech.id} className="h-full w-full" />
                </span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>

          {hasLinks && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-900/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-900 transition-colors hover:bg-slate-950 hover:text-white dark:border-white/15 dark:bg-[#141923] dark:text-white dark:hover:bg-white dark:hover:text-[#0D1017]"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  Repositório
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1017] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-[#0D1017] dark:hover:bg-slate-200"
                >
                  Acessar projeto
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
