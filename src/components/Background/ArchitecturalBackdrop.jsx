const ORBIT_PRESETS = {
  hero: [
    {
      id: 'hero-tl',
      wrapperClass:
        '-top-36 -left-36 h-[420px] w-[420px] md:-top-44 md:-left-28 md:h-[580px] md:w-[580px]',
      nodes: [
        { pos: 'right-[14%] bottom-[14%]', variant: 'ring' },
        { pos: 'bottom-[4%] left-[42%]', variant: 'dot' },
      ],
      ringLayers: 3,
    },
    {
      id: 'hero-br',
      wrapperClass:
        '-right-28 -bottom-32 h-[340px] w-[340px] md:-right-24 md:-bottom-36 md:h-[480px] md:w-[480px]',
      nodes: [
        { pos: 'top-[18%] left-[12%]', variant: 'ring' },
        { pos: 'top-[48%] -left-1', variant: 'dot' },
      ],
      ringLayers: 2,
    },
    {
      id: 'hero-tr',
      wrapperClass:
        'top-16 -right-40 h-[260px] w-[260px] md:top-20 md:-right-32 md:h-[340px] md:w-[340px]',
      nodes: [{ pos: 'bottom-[20%] left-[10%]', variant: 'dot' }],
      ringLayers: 1,
    },
  ],
  about: [
    {
      id: 'about-tr',
      wrapperClass:
        '-top-44 right-[-140px] h-[420px] w-[420px] md:h-[540px] md:w-[540px]',
      nodes: [
        { pos: 'bottom-[18%] left-[10%]', variant: 'ring' },
        { pos: 'bottom-[4%] right-[36%]', variant: 'dot' },
      ],
      ringLayers: 3,
    },
    {
      id: 'about-bl',
      wrapperClass:
        '-bottom-36 -left-36 h-[300px] w-[300px] md:h-[380px] md:w-[380px]',
      nodes: [{ pos: 'top-[16%] right-[14%]', variant: 'ring' }],
      ringLayers: 2,
    },
    {
      id: 'about-mr',
      wrapperClass:
        'bottom-12 -right-24 hidden h-[220px] w-[220px] lg:block',
      nodes: [{ pos: 'top-[18%] left-[14%]', variant: 'dot' }],
      ringLayers: 1,
    },
  ],
  projects: [
    {
      id: 'projects-lm',
      wrapperClass:
        'top-24 -left-44 h-[420px] w-[420px] md:h-[540px] md:w-[540px]',
      nodes: [
        { pos: 'top-[18%] right-[12%]', variant: 'ring' },
        { pos: 'bottom-[18%] right-[14%]', variant: 'dot' },
      ],
      ringLayers: 3,
    },
    {
      id: 'projects-br',
      wrapperClass:
        '-right-36 -bottom-36 h-[360px] w-[360px] md:h-[460px] md:w-[460px]',
      nodes: [{ pos: 'top-[14%] left-[16%]', variant: 'ring' }],
      ringLayers: 2,
    },
    {
      id: 'projects-tr',
      wrapperClass:
        '-top-28 right-10 hidden h-[240px] w-[240px] md:block',
      nodes: [{ pos: 'bottom-[12%] left-[18%]', variant: 'dot' }],
      ringLayers: 1,
    },
  ],
  events: [
    {
      id: 'events-tr',
      wrapperClass:
        '-top-36 -right-36 h-[400px] w-[400px] md:h-[520px] md:w-[520px]',
      nodes: [
        { pos: 'bottom-[15%] left-[14%]', variant: 'ring' },
        { pos: 'top-[42%] -left-1', variant: 'dot' },
      ],
      ringLayers: 3,
    },
    {
      id: 'events-bl',
      wrapperClass:
        '-bottom-40 -left-32 h-[340px] w-[340px] md:h-[440px] md:w-[440px]',
      nodes: [{ pos: 'top-[16%] right-[14%]', variant: 'ring' }],
      ringLayers: 2,
    },
    {
      id: 'events-tl',
      wrapperClass:
        'top-16 -left-28 hidden h-[220px] w-[220px] lg:block',
      nodes: [{ pos: 'bottom-[18%] right-[14%]', variant: 'dot' }],
      ringLayers: 1,
    },
  ],
  footer: [
    {
      id: 'footer-tl',
      wrapperClass:
        '-top-44 -left-36 h-[380px] w-[380px] md:h-[480px] md:w-[480px]',
      nodes: [
        { pos: 'right-[14%] bottom-[16%]', variant: 'ring' },
        { pos: 'bottom-[4%] left-[44%]', variant: 'dot' },
      ],
      ringLayers: 3,
    },
    {
      id: 'footer-br',
      wrapperClass:
        '-right-32 -bottom-44 h-[340px] w-[340px] md:h-[420px] md:w-[420px]',
      nodes: [{ pos: 'top-[16%] left-[16%]', variant: 'ring' }],
      ringLayers: 2,
    },
    {
      id: 'footer-tr',
      wrapperClass:
        '-top-24 -right-24 hidden h-[240px] w-[240px] md:block',
      nodes: [{ pos: 'bottom-[16%] left-[16%]', variant: 'dot' }],
      ringLayers: 1,
    },
  ],
}

const RAIL_TICK_POSITIONS = ['top-[18%]', 'top-1/2', 'bottom-[18%]']

function CornerCrosshair({ className }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`h-3 w-3 ${className}`}
    >
      <path
        d="M6 0v12M0 6h12"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  )
}

/**
 * Minimalist architectural background layer featuring layered orbital arcs,
 * perimeter nodes, edge ruler ticks, and corner crosshairs.
 */
export function ArchitecturalBackdrop({ variant = 'about', theme = 'auto' }) {
  const orbits = ORBIT_PRESETS[variant] ?? ORBIT_PRESETS.about
  const isForcedDark = theme === 'dark'

  const outerRingClass = isForcedDark
    ? 'border-white/[0.14]'
    : 'border-slate-900/[0.17] dark:border-white/[0.14]'
  const midRingClass = isForcedDark
    ? 'border-white/[0.09]'
    : 'border-slate-900/[0.11] dark:border-white/[0.09]'
  const innerRingClass = isForcedDark
    ? 'border-white/[0.06]'
    : 'border-slate-900/[0.07] dark:border-white/[0.06]'
  const nodeRingClass = isForcedDark
    ? 'border-white/40 bg-[#0D1017]'
    : 'border-slate-900/35 bg-[#EAECEF] dark:border-white/40 dark:bg-[#0D1118]'
  const nodeDotClass = isForcedDark
    ? 'bg-white/30'
    : 'bg-slate-900/25 dark:bg-white/30'
  const railClass = isForcedDark
    ? 'border-white/[0.07]'
    : 'border-slate-900/[0.08] dark:border-white/[0.07]'
  const tickClass = isForcedDark
    ? 'bg-white/20'
    : 'bg-slate-900/20 dark:bg-white/20'
  const crosshairClass = isForcedDark
    ? 'text-white/25'
    : 'text-slate-900/25 dark:text-white/25'
  const edgeLineLeft = isForcedDark
    ? 'from-white/[0.14] to-transparent'
    : 'from-slate-900/[0.14] to-transparent dark:from-white/[0.14]'
  const edgeLineRight = isForcedDark
    ? 'from-transparent to-white/[0.14]'
    : 'from-transparent to-slate-900/[0.14] dark:to-white/[0.14]'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Architectural vertical outer rails with ruler tick marks on wide screens */}
      <div
        className={`relative mx-auto hidden h-full w-full max-w-[1320px] border-x ${railClass} xl:block`}
      >
        {RAIL_TICK_POSITIONS.map((posClass) => (
          <div key={posClass}>
            <span
              className={`absolute -left-1.5 h-px w-3 ${tickClass} ${posClass}`}
            />
            <span
              className={`absolute -right-1.5 h-px w-3 ${tickClass} ${posClass}`}
            />
          </div>
        ))}
      </div>

      {/* Subtle horizontal edge axis hairlines fading before the content area */}
      <div
        className={`absolute top-1/2 left-0 hidden h-px w-16 bg-gradient-to-r lg:block ${edgeLineLeft}`}
      />
      <div
        className={`absolute top-1/2 right-0 hidden h-px w-16 bg-gradient-to-r lg:block ${edgeLineRight}`}
      />

      {/* Four-corner coordinate crosshairs */}
      <CornerCrosshair
        className={`absolute top-7 left-6 hidden md:block ${crosshairClass}`}
      />
      <CornerCrosshair
        className={`absolute top-7 right-6 hidden md:block ${crosshairClass}`}
      />
      <CornerCrosshair
        className={`absolute bottom-7 left-6 hidden md:block ${crosshairClass}`}
      />
      <CornerCrosshair
        className={`absolute right-6 bottom-7 hidden md:block ${crosshairClass}`}
      />

      {/* Layered concentric orbital arcs with perimeter marker nodes */}
      {orbits.map((orbit) => (
        <div
          key={orbit.id}
          className={`absolute rounded-full border ${outerRingClass} ${orbit.wrapperClass}`}
        >
          {orbit.ringLayers >= 2 && (
            <div
              className={`absolute inset-7 rounded-full border border-dashed md:inset-10 ${midRingClass}`}
            />
          )}
          {orbit.ringLayers >= 3 && (
            <div
              className={`absolute inset-16 rounded-full border md:inset-22 ${innerRingClass}`}
            />
          )}
          {orbit.nodes.map((node) => (
            <span
              key={node.pos}
              className={`absolute rounded-full ${
                node.variant === 'ring'
                  ? `h-2.5 w-2.5 border ${nodeRingClass}`
                  : `h-1.5 w-1.5 ${nodeDotClass}`
              } ${node.pos}`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
