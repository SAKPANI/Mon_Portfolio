import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const [cursorText, setCursorText] = useState<string>('')
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    // Détection des appareils tactiles
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true)
      return
    }

    const cursor = cursorRef.current
    if (!cursor) return

    // Positionnement instantané et fluide avec quickTo (60 FPS constant)
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power2.out' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power2.out' })

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = target.closest('a, button, [role="button"], input, select, textarea, .interactive-item')
      const isProjectCard = target.closest('.project-slide-item')

      if (isProjectCard) {
        cursor.classList.add('cursor-project')
        cursor.classList.remove('cursor-hover')
        setCursorText('EXPLORER')
      } else if (isInteractive) {
        cursor.classList.add('cursor-hover')
        cursor.classList.remove('cursor-project')
        setCursorText('')
      } else {
        cursor.classList.remove('cursor-hover', 'cursor-project')
        setCursorText('')
      }
    }

    const handleMouseLeaveWindow = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.2 })
    }

    const handleMouseEnterWindow = () => {
      gsap.to(cursor, { opacity: 1, duration: 0.2 })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseover', handleMouseOver, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeaveWindow)
    document.addEventListener('mouseenter', handleMouseEnterWindow)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeaveWindow)
      document.removeEventListener('mouseenter', handleMouseEnterWindow)
    }
  }, [])

  if (isTouchDevice) return null

  return (
    <div
      ref={cursorRef}
      className="custom-cursor flex items-center justify-center font-mono-code text-[9px] font-bold text-white tracking-widest select-none pointer-events-none"
    >
      {cursorText && <span>{cursorText}</span>}
    </div>
  )
}
