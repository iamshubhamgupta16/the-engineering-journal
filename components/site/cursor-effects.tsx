'use client'

import { useEffect, useRef } from 'react'

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, label, [role="button"]'

export function CursorEffects() {
  const layerRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const layer = layerRef.current
    const dot = dotRef.current
    const ring = ringRef.current
    if (!layer || !dot || !ring) return

    const target = { x: -100, y: -100 }
    const ringPos = { x: -100, y: -100 }
    let frame = 0
    let lastTrail = 0

    const tick = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18
      ringPos.y += (target.y - ringPos.y) * 0.18
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`
      if (Math.abs(target.x - ringPos.x) > 0.1 || Math.abs(target.y - ringPos.y) > 0.1) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
      }
    }

    const spawn = (x: number, y: number, className: string) => {
      const node = document.createElement('span')
      node.className = className
      node.style.left = `${x}px`
      node.style.top = `${y}px`
      node.addEventListener('animationend', () => node.remove(), { once: true })
      layer.appendChild(node)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        if (layer.dataset.visible !== 'true') {
          ringPos.x = e.clientX
          ringPos.y = e.clientY
        }
        target.x = e.clientX
        target.y = e.clientY
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
        layer.dataset.visible = 'true'
        const el = e.target instanceof Element ? e.target : null
        layer.dataset.hover = el?.closest(INTERACTIVE_SELECTOR) ? 'true' : 'false'
        if (!frame) frame = requestAnimationFrame(tick)
        return
      }
      const now = performance.now()
      if (now - lastTrail < 40) return
      lastTrail = now
      spawn(e.clientX, e.clientY, 'touch-trail')
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        layer.dataset.pressed = 'true'
      } else {
        layer.dataset.visible = 'false'
        spawn(e.clientX, e.clientY, 'touch-ripple')
      }
    }
    const onUp = () => (layer.dataset.pressed = 'false')
    const onLeave = () => (layer.dataset.visible = 'false')

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      data-visible="false"
      className="cursor-layer pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  )
}
