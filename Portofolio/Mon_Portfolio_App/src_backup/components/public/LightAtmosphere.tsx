import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const LightAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let width = window.innerWidth
    let height = window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000)
    camera.position.set(0, 0, 32)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

    // Forme 3D liquide volumétrique en ruban infini (inspirée de TaskLens)
    const geometry = new THREE.TorusKnotGeometry(9, 2.5, 120, 24, 2, 3)

    // Matériau opalescent bleu translucide satiné
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.15,
      roughness: 0.18,
      metalness: 0.1,
      transmission: 0.65, // Translucidité verre
      ior: 1.45,
      transparent: true,
      opacity: 0.75,
      wireframe: false,
    })

    const ribbon = new THREE.Mesh(geometry, material)
    ribbon.position.set(14, -2, -6)
    scene.add(ribbon)

    // Éclairage studio doux haute fidélité
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.5)
    keyLight.position.set(20, 20, 20)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xa78bfa, 1.8)
    fillLight.position.set(-20, -10, 10)
    scene.add(fillLight)

    // Interaction douce au scroll et à la souris
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width - 0.5) * 2
      mouseY = -(e.clientY / height - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    let animId: number
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function animate() {
      animId = requestAnimationFrame(animate)

      if (!reduceMotion) {
        targetX += (mouseX * 0.8 - targetX) * 0.05
        targetY += (mouseY * 0.8 - targetY) * 0.05

        ribbon.rotation.x += 0.003
        ribbon.rotation.y += 0.004
        ribbon.position.x = 14 + targetX * 2
        ribbon.position.y = -2 + targetY * 2
      }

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
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Canevas 3D Ruban Liquide */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-65" />

      {/* Cercles Graphiques Vermillon Éditoriaux (Style Zhenya Rynzhuk) */}
      <div className="absolute top-24 -left-16 w-64 h-64 rounded-full bg-[#FF3B14] opacity-80 blur-0 mix-blend-multiply" />
      <div className="absolute top-1/2 -right-20 w-80 h-80 rounded-full bg-[#FF3B14] opacity-85 blur-0 mix-blend-multiply" />
      <div className="absolute bottom-20 left-1/3 w-40 h-40 rounded-full bg-[#FF7A59] opacity-75 blur-0 mix-blend-multiply" />

      {/* Lignes blueprint architecturales douces */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
    </div>
  )
}
