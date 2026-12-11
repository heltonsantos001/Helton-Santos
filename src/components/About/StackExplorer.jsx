import { TechIcon } from '../SpotlightPortrait/techIcons.jsx'

const STACK_GROUPS = [
  {
    id: 'backend',
    title: 'Back-end & APIs',
    description:
      'Construção de serviços, criação e integração de APIs e regras de negócio com foco em C# e ASP.NET Core.',
    techs: [
      { id: 'dotnet', name: '.NET' },
      { id: 'csharp', name: 'C#' },
      { id: 'java', name: 'Java' },
      { id: 'python', name: 'Python' },
      { id: 'nodejs', name: 'Node.js' },
    ],
  },
  {
    id: 'frontend',
    title: 'Front-end',
    description:
      'Interfaces web responsivas integradas às APIs, priorizando clareza visual e boa experiência de uso.',
    techs: [
      { id: 'react', name: 'React' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'tailwindcss', name: 'Tailwind CSS' },
      { id: 'vite', name: 'Vite' },
    ],
  },
  {
    id: 'infra',
    title: 'Dados & Infraestrutura',
    description:
      'Modelagem e persistência em bancos relacionais, versionamento, Linux, containers Docker e nuvem.',
    techs: [
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'mysql', name: 'MySQL' },
      { id: 'docker', name: 'Docker' },
      { id: 'linux', name: 'Linux' },
      { id: 'aws', name: 'AWS' },
      { id: 'git', name: 'Git' },
    ],
  },
]

/**
 * Clean, minimalist technical stack overview aligned with the Sobre Mim section.
 */
export function StackExplorer() {
  return (
    <div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
          Stack Técnica
        </p>
        <h3 className="font-sans mt-2 text-2xl leading-[1.12] font-extrabold tracking-tight text-[#0D1017] dark:text-white sm:text-3xl">
          Tecnologias &amp; Ferramentas
        </h3>
      </div>

      <div className="mt-7 divide-y divide-slate-900/10 border-t border-slate-900/10 dark:divide-white/10 dark:border-white/10">
        {STACK_GROUPS.map((group) => (
          <div key={group.id} className="py-5 last:pb-0">
            <h4 className="text-sm font-bold tracking-tight text-[#0D1017] dark:text-white">
              {group.title}
            </h4>

            <p className="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
              {group.description}
            </p>

            <ul className="mt-3.5 flex flex-wrap gap-2">
              {group.techs.map((tech) => (
                <li
                  key={tech.id}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-slate-900/30 hover:bg-slate-900/[0.04] dark:border-white/12 dark:text-slate-200 dark:hover:border-white/30 dark:hover:bg-white/[0.06]"
                >
                  <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center dark:h-4.5 dark:w-4.5 dark:rounded-[4px] dark:bg-white/95 dark:p-0.5">
                    <TechIcon id={tech.id} className="h-full w-full" />
                  </span>
                  <span>{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
