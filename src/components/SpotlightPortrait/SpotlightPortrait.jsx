import { useEffect, useMemo, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { TechIcon } from './techIcons.jsx'
import { DEPTH_STYLES, SPOTLIGHT_TECH_ITEMS } from './techPositions.js'

const DEPTH_KEYS = ['far', 'mid', 'near']

const HOVER_MEDIA_QUERY = '(hover: hover) and (pointer: fine)'

// Extra bleed around the portrait bounds so the radial spotlight never clips against a rectangular wall
const SPOTLIGHT_PAD = 900

function getInitialCanHover() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true
  }
  return window.matchMedia(HOVER_MEDIA_QUERY).matches
}

function TechDepthPlane({
  depth,
  items,
  smoothNormX,
  smoothNormY,
  isVisible,
  shouldReduceMotion,
}) {
  const styleConfig = DEPTH_STYLES[depth]
  const parallaxFactor = shouldReduceMotion ? 0 : styleConfig.parallaxRange

  const planeX = useTransform(smoothNormX, [-1, 1], [-parallaxFactor, parallaxFactor])
  const planeY = useTransform(smoothNormY, [-1, 1], [-parallaxFactor, parallaxFactor])

  return (
    <motion.div
      style={{ x: planeX, y: planeY }}
      className="pointer-events-none absolute inset-0"
    >
      {items.map((item, idx) => (
        <div
          key={item.id}
          style={{ left: `${item.x}%`, top: `${item.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            initial={false}
            animate={
              isVisible
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.8, y: 8 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.18 : 0.28,
              delay: isVisible && !shouldReduceMotion ? (idx % 5) * 0.025 : 0,
              ease: 'easeOut',
            }}
          >
            <motion.div
              animate={
                isVisible && !shouldReduceMotion
                  ? {
                      y: [0, -item.floatY, 0],
                      x: [0, item.floatX, 0],
                    }
                  : { y: 0, x: 0 }
              }
              transition={
                isVisible && !shouldReduceMotion
                  ? {
                      duration: item.duration,
                      delay: item.delay,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                    }
                  : { duration: 0.2 }
              }
              title={item.name}
              aria-label={item.name}
              className={`flex items-center justify-center border border-white/85 bg-white/90 backdrop-blur-md ${styleConfig.sizeClass} ${styleConfig.opacityClass} ${styleConfig.shadowClass}`}
            >
              <TechIcon id={item.id} className={styleConfig.iconClass} />
            </motion.div>
          </motion.div>
        </div>
      ))}
    </motion.div>
  )
}

/**
 * Wraps the portrait photograph untouched and adds an Interactive Spotlight Reveal
 * layer that uncovers floating technology icons around the silhouette on hover
 * (with an automatic/tap ambient spotlight fallback on touch devices).
 */
export function SpotlightPortrait({ src, alt, imgClassName = '' }) {
  const containerRef = useRef(null)
  const isHoverActiveRef = useRef(false)
  const touchHoldUntilRef = useRef(0)
  const tapPosRef = useRef(null)
  const resumeElapsedRef = useRef(0)

  const shouldReduceMotion = useReducedMotion()
  const [canHover, setCanHover] = useState(getInitialCanHover)
  const [isHovered, setIsHovered] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const rawRadius = useMotionValue(0)

  const posSpringConfig = shouldReduceMotion
    ? { stiffness: 1000, damping: 100 }
    : { stiffness: 380, damping: 34, mass: 0.32 }

  const radiusSpringConfig = shouldReduceMotion
    ? { stiffness: 1000, damping: 100 }
    : { stiffness: 260, damping: 28 }

  const smoothX = useSpring(rawX, posSpringConfig)
  const smoothY = useSpring(rawY, posSpringConfig)
  const smoothNormX = useSpring(normX, { stiffness: 180, damping: 26 })
  const smoothNormY = useSpring(normY, { stiffness: 180, damping: 26 })
  const smoothRadius = useSpring(rawRadius, radiusSpringConfig)

  const maskX = useTransform(smoothX, (value) => value + SPOTLIGHT_PAD)
  const maskY = useTransform(smoothY, (value) => value + SPOTLIGHT_PAD)

  const maskImage = useMotionTemplate`radial-gradient(circle ${smoothRadius}px at ${maskX}px ${maskY}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.92) 45%, rgba(0, 0, 0, 0.44) 74%, rgba(0, 0, 0, 0) 100%)`
  const auraBackground = useMotionTemplate`radial-gradient(circle ${smoothRadius}px at ${maskX}px ${maskY}px, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.045) 48%, rgba(255, 255, 255, 0) 100%)`

  const groupedByDepth = useMemo(
    () =>
      DEPTH_KEYS.reduce((acc, key) => {
        acc[key] = SPOTLIGHT_TECH_ITEMS.filter((item) => item.depth === key)
        return acc
      }, {}),
    [],
  )

  // Listen for pointer capability changes (e.g. hybrid laptops / tablets)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mq = window.matchMedia(HOVER_MEDIA_QUERY)
    const handleChange = (event) => {
      setCanHover(event.matches)
      if (!event.matches) {
        setIsHovered(false)
        isHoverActiveRef.current = false
      }
    }
    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [])

  // Touch / non-hover devices: run a calm, face-safe roving spotlight unless reduced motion is requested
  useEffect(() => {
    if (canHover) return undefined

    const el = containerRef.current
    if (!el) return undefined

    if (shouldReduceMotion) {
      const rect = el.getBoundingClientRect()
      smoothX.jump(rect.width * 0.22)
      smoothY.jump(rect.height * 0.65)
      rawRadius.set(Math.min(180, Math.max(130, rect.width * 0.36)))
      return undefined
    }

    let rafId = 0
    let lastNow = performance.now()
    let orbitPhase = 0

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000))
      lastNow = now

      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0 && now > touchHoldUntilRef.current) {
        orbitPhase += dt
        // Smooth figure-8 path orbiting shoulders, sides, and lower torso (skipping face)
        const orbitPx = 0.5 + 0.33 * Math.sin(orbitPhase * 0.55)
        const orbitPy = 0.64 + 0.18 * Math.sin(orbitPhase * 1.1)

        let px = orbitPx
        let py = orbitPy

        // Ease smoothly back from the tapped point into the orbit instead of snapping
        if (tapPosRef.current) {
          resumeElapsedRef.current += dt
          const progress = Math.min(1, resumeElapsedRef.current / 0.95)
          const ease = progress * progress * (3 - 2 * progress)
          px = tapPosRef.current.px + (orbitPx - tapPosRef.current.px) * ease
          py = tapPosRef.current.py + (orbitPy - tapPosRef.current.py) * ease
          if (progress >= 1) {
            tapPosRef.current = null
          }
        }

        rawX.set(rect.width * px)
        rawY.set(rect.height * py)
        normX.set((px - 0.5) * 2)
        normY.set((py - 0.5) * 2)
        rawRadius.set(Math.min(165, Math.max(125, rect.width * 0.34)))
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [canHover, shouldReduceMotion, normX, normY, rawRadius, rawX, rawY, smoothX, smoothY])

  // Mouse devices: track pointer across the full Hero section so the spotlight glides fluidly with no portrait-box edge
  useEffect(() => {
    if (!canHover) return undefined

    const containerEl = containerRef.current
    if (!containerEl) return undefined

    const targetEl = containerEl.closest('section') ?? containerEl

    const updateFromPointer = (clientX, clientY, jumpOnEnter = false) => {
      const rect = containerEl.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return

      const x = clientX - rect.left
      const y = clientY - rect.top
      const radius = Math.min(275, Math.max(185, rect.width * 0.31))

      if (jumpOnEnter) {
        smoothX.jump(x)
        smoothY.jump(y)
      }
      rawX.set(x)
      rawY.set(y)
      normX.set(Math.max(-1, Math.min(1, (x / rect.width - 0.5) * 2)))
      normY.set(Math.max(-1, Math.min(1, (y / rect.height - 0.5) * 2)))
      rawRadius.set(radius)
    }

    const onEnter = (event) => {
      if (event.pointerType !== 'mouse') return
      const shouldJump = !isHoverActiveRef.current
      isHoverActiveRef.current = true
      updateFromPointer(event.clientX, event.clientY, shouldJump)
      setIsHovered(true)
    }

    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const shouldJump = !isHoverActiveRef.current
      isHoverActiveRef.current = true
      updateFromPointer(event.clientX, event.clientY, shouldJump)
      setIsHovered((prev) => (prev ? prev : true))
    }

    const onLeave = (event) => {
      if (event.pointerType !== 'mouse') return
      isHoverActiveRef.current = false
      setIsHovered(false)
      rawRadius.set(0)
      normX.set(0)
      normY.set(0)
    }

    targetEl.addEventListener('pointerenter', onEnter)
    targetEl.addEventListener('pointermove', onMove)
    targetEl.addEventListener('pointerleave', onLeave)

    return () => {
      targetEl.removeEventListener('pointerenter', onEnter)
      targetEl.removeEventListener('pointermove', onMove)
      targetEl.removeEventListener('pointerleave', onLeave)
    }
  }, [canHover, normX, normY, rawRadius, rawX, rawY, smoothX, smoothY])

  const handlePointerDown = (event) => {
    if (canHover) return
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return

    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
    tapPosRef.current = { px, py }
    resumeElapsedRef.current = 0
    touchHoldUntilRef.current = performance.now() + 1200

    rawX.set(rect.width * px)
    rawY.set(rect.height * py)
    normX.set((px - 0.5) * 2)
    normY.set((py - 0.5) * 2)
    rawRadius.set(Math.min(175, Math.max(135, rect.width * 0.36)))
  }

  const isSpotlightVisible = canHover ? isHovered : true

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      className="pointer-events-auto relative inline-block select-none"
    >
      {/* Original portrait photograph — strictly unmodified */}
      <img src={src} alt={alt} draggable={false} className={imgClassName} />

      {/* Feathered circular spotlight reveal layer padded beyond portrait bounds to avoid hard clipping */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isSpotlightVisible ? 1 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.15 : 0.28, ease: 'easeOut' }}
        style={{
          top: -SPOTLIGHT_PAD,
          right: -SPOTLIGHT_PAD,
          bottom: -SPOTLIGHT_PAD,
          left: -SPOTLIGHT_PAD,
          maskImage,
          WebkitMaskImage: maskImage,
        }}
        className="pointer-events-none absolute"
      >
        <motion.div
          style={{ background: auraBackground }}
          className="pointer-events-none absolute inset-0"
        />

        <div
          style={{
            top: SPOTLIGHT_PAD,
            right: SPOTLIGHT_PAD,
            bottom: SPOTLIGHT_PAD,
            left: SPOTLIGHT_PAD,
          }}
          className="pointer-events-none absolute"
        >
          {DEPTH_KEYS.map((depth) => (
            <TechDepthPlane
              key={depth}
              depth={depth}
              items={groupedByDepth[depth]}
              smoothNormX={smoothNormX}
              smoothNormY={smoothNormY}
              isVisible={isSpotlightVisible}
              shouldReduceMotion={Boolean(shouldReduceMotion)}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
