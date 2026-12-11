import { motion, useReducedMotion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'

/**
 * Tactile pill switch for toggling between light and dark mode.
 */
export function ThemeToggle({ isDark, onToggle }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Desativar modo noturno' : 'Ativar modo noturno'}
      title={isDark ? 'Modo claro' : 'Modo noturno'}
      onClick={onToggle}
      className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:focus-visible:outline-white ${
        isDark
          ? 'border-white/20 bg-white/12'
          : 'border-slate-900/12 bg-slate-900/[0.06]'
      }`}
    >
      {/* Background icons */}
      <span
        aria-hidden="true"
        className="pointer-events-none flex w-full items-center justify-between px-1.5"
      >
        <Sun
          className={`h-3 w-3 transition-opacity ${
            isDark ? 'text-slate-400 opacity-60' : 'opacity-0'
          }`}
        />
        <Moon
          className={`h-3 w-3 transition-opacity ${
            isDark ? 'opacity-0' : 'text-slate-500 opacity-70'
          }`}
        />
      </span>

      {/* Sliding thumb */}
      <motion.span
        layout={!shouldReduceMotion}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 500, damping: 34 }
        }
        className={`absolute top-0.5 flex h-5.5 w-5.5 items-center justify-center rounded-full shadow-xs ${
          isDark
            ? 'right-0.5 bg-white text-[#0D1017]'
            : 'left-0.5 bg-white text-[#0D1017]'
        }`}
      >
        {isDark ? (
          <Moon className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Sun className="h-3 w-3" aria-hidden="true" />
        )}
      </motion.span>
    </button>
  )
}
