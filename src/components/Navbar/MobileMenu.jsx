import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

export function MobileMenu({ isOpen, links, activeLink, onSelectLink, onClose }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: -10,
                  scale: 0.97,
                  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                }
          }
          transition={{
            duration: shouldReduceMotion ? 0.1 : 0.42,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-3 origin-top rounded-2xl border border-slate-900/10 bg-white/55 p-4 shadow-[0_16px_36px_rgba(15,23,42,0.12)] backdrop-blur-xl dark:border-white/12 dark:bg-[#0D1017]/52 dark:shadow-[0_16px_36px_rgba(0,0,0,0.5)] md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {links.map((link, idx) => {
              const isActive = activeLink === link.id
              return (
                <motion.li
                  key={link.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.34,
                    delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    href={link.href}
                    onClick={() => {
                      onSelectLink(link.id)
                      onClose()
                    }}
                    className={`block rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'bg-slate-900/10 text-slate-950 dark:bg-white/14 dark:text-white'
                        : 'text-slate-800 hover:bg-slate-900/8 hover:text-slate-950 dark:text-slate-100 dark:hover:bg-white/[0.08] dark:hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              )
            })}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
