'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

const particleOffsets = [[-45, -27], [15, -49], [51, -16], [38, 34], [-17, 49], [-49, 19]]
const rippleDuration = 450

export function PointerRipple() {
  const layerRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const isStudio = pathname.startsWith('/studio')

  useEffect(() => {
    const layer = layerRef.current
    if (!layer || isStudio) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const showRipple = (event: MouseEvent) => {
      if (reducedMotion.matches || event.detail === 0 || event.button !== 0) return
      const target = event.target
      if (!(target instanceof Element) || target.closest('input, textarea, select, [contenteditable]')) return

      const isProject = Boolean(target.closest('[data-project-ripple]'))
      const burst = document.createElement('span')
      burst.className = 'pointer-ripple'
      burst.style.left = `${event.clientX}px`
      burst.style.top = `${event.clientY}px`

      const ring = document.createElement('span')
      ring.className = isProject ? 'pointer-ripple-ring pointer-ripple-ring-project' : 'pointer-ripple-ring'
      burst.append(ring)
      layer.append(burst)

      const ringAnimation = ring.animate([
        { transform: 'scale(0.13)', opacity: isProject ? 0.72 : 0.34 },
        { transform: 'scale(1)', opacity: 0 },
      ], { duration: rippleDuration, easing: 'cubic-bezier(0.2, 0.65, 0.3, 1)' })

      if (isProject) {
        for (const [x, y] of particleOffsets) {
          const particle = document.createElement('span')
          particle.className = 'pointer-ripple-particle'
          burst.append(particle)
          particle.animate([
            { transform: 'translate(0, 0) scale(0.8)', opacity: 0.85 },
            { transform: `translate(${x}px, ${y}px) scale(0.25)`, opacity: 0 },
          ], { duration: rippleDuration, easing: 'ease-out' })
        }
      }

      ringAnimation.finished.then(() => burst.remove(), () => burst.remove())
    }

    document.addEventListener('click', showRipple, { capture: true, passive: true })
    return () => {
      document.removeEventListener('click', showRipple, true)
      layer.replaceChildren()
    }
  }, [isStudio])

  return <div ref={layerRef} className="pointer-ripple-layer" aria-hidden="true" />
}
