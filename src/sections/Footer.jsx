import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { ArchitecturalBackdrop } from '../components/Background/ArchitecturalBackdrop.jsx'
import { CONTACT_INFO, FOOTER_NAV_LINKS, SOCIAL_LINKS } from '../data/contact.js'
import { SocialIcon } from '../components/Footer/SocialIcon.jsx'

export function Footer() {
  const shouldReduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const currentYear = new Date().getFullYear()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`
    }
  }

  return (
    <footer
      id="contato"
      aria-labelledby="footer-heading"
      className="relative w-full scroll-mt-16 overflow-hidden border-t border-white/10 bg-[#0D1017] pt-16 pb-8 text-white transition-colors duration-300 dark:bg-[#06080D] md:pt-24 md:pb-10"
    >
      {/* Architectural dark backdrop & subtle top studio highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.04),transparent_60%)]"
      />
      <ArchitecturalBackdrop variant="footer" theme="dark" />

      <div className="relative z-10 mx-auto w-[calc(100%-2rem)] max-w-6xl px-2 md:px-7">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Brand & Contact CTA */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#inicio"
                className="text-xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-80"
              >
                {CONTACT_INFO.brand}
              </a>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                {CONTACT_INFO.availability}
              </span>
            </div>

            <h2
              id="footer-heading"
              className="font-sans mt-5 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Vamos Conversar
            </h2>

            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-400">
              Aberto para projetos, colaborações e oportunidades na área de
              desenvolvimento de software. Fique à vontade para entrar em contato.
            </p>

            {/* Primary email actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0D1017] shadow-sm transition-colors hover:bg-slate-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Enviar e-mail
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.1]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">E-mail copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{CONTACT_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-7 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
                Contato & Local
              </h3>
              <p className="flex items-center gap-2 text-sm text-slate-400">
                <Phone className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <a
                  href="https://wa.me/5581997717292"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <span>{CONTACT_INFO.location}</span>
              </p>
            </div>
          </div>

          {/* Social networks column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
              Redes Sociais & Contato
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Acompanhe conteúdos, códigos e novidades nas plataformas abaixo:
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
              {SOCIAL_LINKS.map((social) => {
                const isExternal = social.href.startsWith('http')
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={`${social.name} — ${social.handle}`}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-slate-200 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.07] text-slate-200 transition-colors group-hover:bg-white group-hover:text-[#0D1017]">
                        <SocialIcon id={social.id} className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-bold tracking-wide">{social.name}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {currentYear} {CONTACT_INFO.name}. Todos os direitos reservados.
          </p>

          <span className="hidden text-slate-500 sm:inline">
            {CONTACT_INFO.role}
          </span>
        </div>
      </div>
    </footer>
  )
}
