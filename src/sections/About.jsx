import { motion, useReducedMotion } from 'motion/react'
import { ArchitecturalBackdrop } from '../components/Background/ArchitecturalBackdrop.jsx'
import { StackExplorer } from '../components/About/StackExplorer.jsx'

export function About() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-formacao-heading"
      className="relative w-full scroll-mt-16 overflow-hidden border-t border-slate-900/8 bg-[#EAECEF] py-20 transition-colors duration-300 dark:border-white/10 dark:bg-[#0D1118] md:py-28"
    >
      {/* Architectural geometric backdrop matching Hero visual language */}
      <ArchitecturalBackdrop variant="about" />

      <div className="relative z-10 mx-auto w-[calc(100%-2rem)] max-w-6xl px-2 md:px-7">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Formação & Sobre Mim */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            {/* Formação highlight block */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap text-slate-500 dark:text-slate-400 sm:text-xs sm:tracking-[0.16em]">
                <span className="font-bold text-slate-900 dark:text-white">Formação</span>
                <span className="mx-1.5 text-slate-300 dark:text-slate-600 sm:mx-2" aria-hidden="true">
                  —
                </span>
                <span>6º período (em andamento)</span>
              </p>

              <h2
                id="sobre-formacao-heading"
                className="font-sans mt-2 text-3xl leading-[1.08] font-extrabold tracking-tight text-[#0D1017] dark:text-white sm:text-4xl"
              >
                Engenharia da Computação
              </h2>
            </div>

            {/* Sobre mim narrative */}
            <div className="mt-8 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-800 dark:text-slate-200">
                Sobre mim
              </h3>

              <div className="space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                <p>
                  Sou desenvolvedor de software com experiência na área de tecnologia,
                  atuando no desenvolvimento Full Stack e participando da construção e
                  evolução de soluções digitais.
                </p>

                <p>
                  Minha atuação envolve o desenvolvimento de aplicações, criação e
                  integração de APIs, implementação de funcionalidades e interação com
                  diferentes camadas de um sistema, desde o Front-end até o Back-end.
                </p>

                <p>
                  Tenho maior afinidade com o ecossistema .NET, trabalhando com
                  tecnologias como C# e ASP.NET Core. Além disso, também utilizo
                  JavaScript, React, Java e Python, explorando diferentes ferramentas
                  e abordagens para desenvolver soluções eficientes.
                </p>

                <p>
                  Ao longo da minha trajetória, venho adquirindo experiência com bancos
                  de dados, versionamento de código, ambientes Linux, Docker e serviços
                  em nuvem.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right column: Interactive Full-Stack Architecture Explorer */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <StackExplorer />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
