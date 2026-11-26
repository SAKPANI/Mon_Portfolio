import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const WarpBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let width = window.innerWidth
    let height = window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 1000)
    camera.position.set(0, 0, 40)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

    // Grille Warp Drive au sol et au plafond (Tunnel de données infini)
    const lineCount = 40
    const pointsPerLine = 60
    const gridPositions = new Float32Array(lineCount * pointsPerLine * 3 * 2)
    const gridColors = new Float32Array(lineCount * pointsPerLine * 3 * 2)

    const cyanColor = new THREE.Color(0x22d3ee)
    const purpleColor = new THREE.Color(0x8b5cf6)
    const blueColor = new THREE.Color(0x2563eb)

    let idx = 0
    // Sol et Plafond
    for (let surface = -1; surface <= 1; surface += 2) {
      const yBase = surface * 24
      for (let i = 0; i < lineCount; i++) {
        const x = (i - lineCount / 2) * 5
        const color = i % 3 === 0 ? cyanColor : i % 3 === 1 ? purpleColor : blueColor

        for (let j = 0; j < pointsPerLine - 1; j++) {
          const z1 = j * 8 - 250
          const z2 = (j + 1) * 8 - 250

          gridPositions[idx] = x
          gridPositions[idx + 1] = yBase
          gridPositions[idx + 2] = z1
          gridColors[idx] = color.r
          gridColors[idx + 1] = color.g
          gridColors[idx + 2] = color.b

          gridPositions[idx + 3] = x
          gridPositions[idx + 4] = yBase
          gridPositions[idx + 5] = z2
          gridColors[idx + 3] = color.r
          gridColors[idx + 4] = color.g
          gridColors[idx + 5] = color.b

          idx += 6
        }
      }
    }

    const gridGeo = new THREE.BufferGeometry()
    gridGeo.setAttribute('position', new THREE.BufferAttribute(gridPositions, 3))
    gridGeo.setAttribute('color', new THREE.BufferAttribute(gridColors, 3))

    const gridMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    })

    const tunnelLines = new THREE.LineSegments(gridGeo, gridMat)
    scene.add(tunnelLines)

    // Quelques étoiles filantes de calcul (flux de tenseurs)
    const starCount = 80
    const starGeo = new THREE.BufferGeometry()
    const starPos = new Float32Array(starCount * 3)
    const starSpeeds: number[] = []

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 120
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 50
      starPos[i * 3 + 2] = Math.random() * -300
      starSpeeds.push(1.2 + Math.random() * 2)
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 2,
      transparent: true,
      opacity: 0.8,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // Écouteur de scroll pour accélérer l'immersion Warp Speed
    let scrollSpeed = 0
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      const currentY = window.scrollY
      scrollSpeed = Math.abs(currentY - lastScrollY) * 0.05
      lastScrollY = currentY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    let animId: number
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function animate() {
      animId = requestAnimationFrame(animate)

      // Vitesse d'avancée fluide
      const currentSpeed = (reduceMotion ? 0.3 : 0.8) + scrollSpeed
      scrollSpeed *= 0.92 // Amortissement doux

      // Avancement de la grille spatiale
      tunnelLines.position.z += currentSpeed
      if (tunnelLines.position.z > 8) {
        tunnelLines.position.z = 0
      }

      // Avancement des flux d'étoiles
      const posArr = starGeo.attributes.position.array as Float32Array
      for (let i = 0; i < starCount; i++) {
        posArr[i * 3 + 2] += starSpeeds[i] + currentSpeed * 1.5
        if (posArr[i * 3 + 2] > 40) {
          posArr[i * 3 + 2] = -260
          posArr[i * 3] = (Math.random() - 0.5) * 120
          posArr[i * 3 + 1] = (Math.random() - 0.5) * 50
        }
      }
      starGeo.attributes.position.needsUpdate = true

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      gridGeo.dispose()
      gridMat.dispose()
      starGeo.dispose()
      starMat.dispose()
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Canevas WebGL Warp Drive */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* Halos lumineux volumétriques (Bleu profond & Violet) */}
      <div className="absolute top-1/4 -left-48 w-[600px] h-[600px] rounded-full glow-spot-blue blur-[140px]" />
      <div className="absolute top-1/2 -right-48 w-[650px] h-[650px] rounded-full glow-spot-purple blur-[160px]" />
      <div className="absolute bottom-0 left-1/3 w-[700px] h-[700px] rounded-full glow-spot-cyan blur-[180px] opacity-30" />
    </div>
  )
}
