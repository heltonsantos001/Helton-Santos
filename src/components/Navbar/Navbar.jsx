import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme.js'
import { MobileMenu } from './MobileMenu.jsx'
import { ThemeToggle } from './ThemeToggle.jsx'

const NAV_LINKS = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'sobre', label: 'Sobre', href: '#sobre' },
  { id: 'projetos', label: 'Projetos', href: '#projetos' },
  { id: 'eventos', label: 'Eventos', href: '#eventos' },
]

export function Navbar() {
  const [activeLink, setActiveLink] = useState('inicio')
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const headerRef = useRef(null)

  // Block page scrolling when wheeling or swiping directly over the navbar/menu
  useEffect(() => {
    const headerEl = headerRef.current
    if (!headerEl) return undefined

    const preventScrollOverMenu = (event) => {
      event.preventDefault()
    }

    headerEl.addEventListener('wheel', preventScrollOverMenu, { passive: false })
    headerEl.addEventListener('touchmove', preventScrollOverMenu, { passive: false })

    return () => {
      headerEl.removeEventListener('wheel', preventScrollOverMenu)
      headerEl.removeEventListener('touchmove', preventScrollOverMenu)
    }
  }, [])

  // Close mobile navigation menu when the page scrolls
  useEffect(() => {
    if (!isMobileOpen) return undefined

    const handleScroll = () => {
      setIsMobileOpen(false)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isMobileOpen])

  return (
    <header
      ref={headerRef}
      className="fixed top-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 touch-none overscroll-none md:top-7"
    >
      <nav
        aria-label="Navegação principal"
        className="grid grid-cols-2 items-center rounded-2xl border border-slate-900/8 bg-white/92 px-5 py-3 shadow-[0_12px_32px_rgba(15,23,42,0.07)] backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0D1017]/88 dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)] md:grid-cols-[1fr_auto_1fr] md:px-7 md:py-3.5"
      >
        <a
          href="#inicio"
          onClick={() => setActiveLink('inicio')}
          className="justify-self-start whitespace-nowrap text-base font-extrabold tracking-tight text-slate-950 transition-opacity hover:opacity-75 dark:text-white sm:text-lg md:text-xl"
        >
          Helton Santos
        </a>

        <ul className="hidden items-center gap-8 justify-self-center md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeLink === link.id
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setActiveLink(link.id)}
                  className={`text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden items-center gap-5 justify-self-end md:flex">
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

          <a
            href="#contato"
            onClick={() => setActiveLink('contato')}
            className={`group inline-flex items-center text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
              activeLink === 'contato'
                ? 'text-slate-950 dark:text-white'
                : 'text-slate-800 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white'
            }`}
          >
            <span className="border-b border-slate-900/25 pb-0.5 transition-colors group-hover:border-slate-950 dark:border-white/25 dark:group-hover:border-white">
              Contato
            </span>
          </a>
        </div>

        <div className="flex items-center gap-2.5 justify-self-end md:hidden">
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={isMobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMobileOpen}
            className="inline-flex items-center justify-center rounded-xl p-1.5 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <MobileMenu
        isOpen={isMobileOpen}
        links={[...NAV_LINKS, { id: 'contato', label: 'Contato', href: '#contato' }]}
        activeLink={activeLink}
        onSelectLink={setActiveLink}
        onClose={() => setIsMobileOpen(false)}
      />
    </header>
  )
}
