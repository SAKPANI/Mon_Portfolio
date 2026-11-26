import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import {
  Sparkles,
  ArrowUpRight,
  Github,
  Award,
  Terminal,
  Cpu,
  Activity,
  Layers,
} from 'lucide-react'

interface Hero3DProps {
  onContactClick: () => void
}

export const Hero3D: React.FC<Hero3DProps> = ({ onContactClick }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const typewriterRef = useRef<HTMLSpanElement | null>(null)
  const [activeCluster, setActiveCluster] = useState<'all' | 'timeseries' | 'nlp_ml'>('all')

  // Effet machine à écrire haute précision
  useEffect(() => {
    const el = typewriterRef.current
    if (!el) return
    const text = 'Data Scientist & AI Engineer in the making'
    let i = 0
    let timer: ReturnType<typeof setTimeout>
    const type = () => {
      if (i <= text.length) {
        el.textContent = text.slice(0, i)
        i++
        timer = setTimeout(type, 50)
      }
    }
    type()
    return () => clearTimeout(timer)
  }, [])

  // Moteur 3D : Visualiseur d'Espace Latent & Tenseurs (Three.js)
  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    let width = container.clientWidth
    let height = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000)
    camera.position.set(0, 0, 52)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Création de 3 clusters thématiques dans l'espace latent
    // Cluster 1: Séries Temporelles (Cyan) | Cluster 2: Machine Learning (Cobalt) | Cluster 3: Data Analytics (Violet)
    const CLUSTER_CONFIG = [
      { count: 28, center: new THREE.Vector3(-12, 4, 0), color: 0x00f0ff, radius: 10 },
      { count: 26, center: new THREE.Vector3(12, -4, 2), color: 0x3b82f6, radius: 11 },
      { count: 24, center: new THREE.Vector3(0, 8, -6), color: 0x8b5cf6, radius: 9 },
    ]

    const totalPoints = CLUSTER_CONFIG.reduce((acc, c) => acc + c.count, 0)
    const positions = new Float32Array(totalPoints * 3)
    const colors = new Float32Array(totalPoints * 3)
    const originalPositions: THREE.Vector3[] = []
    const velocities: THREE.Vector3[] = []

    let pIndex = 0
    CLUSTER_CONFIG.forEach((cluster) => {
      const cColor = new THREE.Color(cluster.color)
      for (let i = 0; i < cluster.count; i++) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = Math.cbrt(Math.random()) * cluster.radius

        const x = cluster.center.x + r * Math.sin(phi) * Math.cos(theta)
        const y = cluster.center.y + r * Math.sin(phi) * Math.sin(theta)
        const z = cluster.center.z + r * Math.cos(phi)

        positions[pIndex * 3] = x
        positions[pIndex * 3 + 1] = y
        positions[pIndex * 3 + 2] = z

        colors[pIndex * 3] = cColor.r
        colors[pIndex * 3 + 1] = cColor.g
        colors[pIndex * 3 + 2] = cColor.b

        originalPositions.push(new THREE.Vector3(x, y, z))
        velocities.push(
          new THREE.Vector3(
            (Math.random() - 0.5) * 0.02,
            (Math.random() - 0.5) * 0.02,
            (Math.random() - 0.5) * 0.015
          )
        )
        pIndex++
      }
    })

    const pointGeometry = new THREE.BufferGeometry()
    pointGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pointGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const pointMaterial = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    })

    const points = new THREE.Points(pointGeometry, pointMaterial)
    scene.add(points)

    // Faisceaux d'attention vectoriels (Lignes sous seuil de distance)
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.18,
    })
    const lineGeometry = new THREE.BufferGeometry()
    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial)
    scene.add(lineSegments)

    const MAX_DISTANCE = 16

    function updateVectors() {
      const linePositions: number[] = []
      for (let i = 0; i < totalPoints; i++) {
        for (let j = i + 1; j < totalPoints; j++) {
          const dx = positions[i * 3] - positions[j * 3]
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

          if (dist < MAX_DISTANCE) {
            linePositions.push(
              positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
              positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
            )
          }
        }
      }
      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    }

    // Suivi interactif doux de la souris (Amorti / Damping)
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseX = ((e.clientX - rect.left) / width - 0.5) * 2
      mouseY = -((e.clientY - rect.top) / height - 0.5) * 2
    }

    window.addEventListener('mousemove', handleMouseMove)

    let animId: number
    let frame = 0
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function animate() {
      animId = requestAnimationFrame(animate)

      // Interpolation amortie de la caméra
      targetX += (mouseX * 8 - targetX) * 0.04
      targetY += (mouseY * 6 - targetY) * 0.04
      camera.position.x = targetX
      camera.position.y = targetY
      camera.lookAt(scene.position)

      // Oscillations légères des tenseurs
      for (let i = 0; i < totalPoints; i++) {
        positions[i * 3] += velocities[i].x
        positions[i * 3 + 1] += velocities[i].y
        positions[i * 3 + 2] += velocities[i].z

        const orig = originalPositions[i]
        const dFromOrig = Math.sqrt(
          Math.pow(positions[i * 3] - orig.x, 2) +
          Math.pow(positions[i * 3 + 1] - orig.y, 2) +
          Math.pow(positions[i * 3 + 2] - orig.z, 2)
        )

        if (dFromOrig > 4) {
          velocities[i].negate()
        }
      }
      pointGeometry.attributes.position.needsUpdate = true

      if (frame % 2 === 0) updateVectors()
      frame++

      scene.rotation.y += 0.001
      renderer.render(scene, camera)
    }

    if (!reduceMotion) {
      animate()
    } else {
      updateVectors()
      renderer.render(scene, camera)
    }

    const handleResize = () => {
      if (!container) return
      width = container.clientWidth
      height = container.clientHeight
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
      pointGeometry.dispose()
      lineGeometry.dispose()
      pointMaterial.dispose()
      lineMaterial.dispose()
    }
  }, [])

  return (
    <section className="relative pt-28 pb-16 px-6 max-w-7xl mx-auto">
      {/* Grille Bento Inspirée de Voidfolio & Minh Pham */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Tuile 1 : Carte d'identité Principale (7 cols) */}
        <div className="md:col-span-7 bento-card p-8 sm:p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
          {/* Badge statut actif en haut */}
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono-code">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Disponible · Stages & Collaborations</span>
            </div>

            <div className="font-mono-code text-[11px] text-slate-500">
              LOMÉ (UTC+0)
            </div>
          </div>

          {/* Titre monumental en Space Grotesk */}
          <div className="space-y-4 my-auto">
            <div className="font-mono-code text-xs text-cyan-400 tracking-wider uppercase flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5" />
              <span>Ingénierie IA · Big Data · Data Science</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold font-display tracking-tight text-white leading-tight">
              SAKPANI<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
                Paguiyedou
              </span>
            </h1>

            <div className="font-mono-code text-sm sm:text-base text-slate-300 flex items-center gap-1.5 min-h-[28px]">
              <span className="text-cyan-400">$</span>
              <span ref={typewriterRef}></span>
              <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse" />
            </div>

            <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed pt-2">
              Étudiant en 2ᵉ année à l'École Polytechnique de Lomé (EPL). Je conçois des pipelines de Machine Learning, analyse des séries temporelles complexes et transforme des données massives en décisions automatisées.
            </p>
          </div>

          {/* Boutons d'action rapides */}
          <div className="pt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={onContactClick}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-semibold text-sm shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
            >
              <span>Démarrer un échange</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="#projects"
              className="px-5 py-3 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 text-sm font-display font-medium transition-all"
            >
              Explorer les modèles
            </a>
          </div>
        </div>

        {/* Tuile 2 : Observatoire d'Espace Latent 3D (5 cols) */}
        <div
          ref={containerRef}
          className="md:col-span-5 bento-card rounded-3xl relative min-h-[380px] p-6 flex flex-col justify-between overflow-hidden"
        >
          {/* Canvas WebGL interactif */}
          <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-auto" />

          {/* Overlay informatif d'ingénierie */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] font-mono-code text-cyan-300">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>Espace Latent 3D // UMAP</span>
            </div>
            <div className="text-[10px] font-mono-code text-slate-500">
              Survolez pour interagir
            </div>
          </div>

          {/* Légende scientifique en bas */}
          <div className="relative z-10 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono-code text-slate-400 bg-slate-950/60 p-2.5 rounded-xl backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400" /> Time Series
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> Churn ML
              </span>
            </div>
            <span className="text-slate-500">k-NN = 16</span>
          </div>
        </div>

        {/* Tuile 3 : Highlight Hackathon & Compétition (4 cols) */}
        <div className="md:col-span-4 bento-card p-6 rounded-3xl flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono-code text-amber-300 bg-amber-950/50 px-2 py-0.5 rounded border border-amber-500/30">
              Compétition IA
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono-code text-slate-400 uppercase tracking-wider">
              Hackathon AI for4youth
            </div>
            <h3 className="text-lg font-bold font-display text-white group-hover:text-amber-300 transition-colors">
              Prévision de la demande sanguine
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Modélisation prédictive des besoins vitaux en produits sanguins à horizon J+7 pour les centres de transfusion.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono-code text-slate-400 mt-3">
            <span>Horizon: J+7</span>
            <span className="text-cyan-400 font-semibold">Time Series</span>
          </div>
        </div>

        {/* Tuile 4 : Stack Active & Technologies (5 cols) */}
        <div className="md:col-span-5 bento-card p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-mono-code text-cyan-400 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>Core Stack // Machine Learning</span>
            </div>
            <span className="text-[10px] font-mono-code text-slate-500">Production</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 my-2">
            {[
              { name: 'Python', role: 'Langage cœur', status: 'Expert' },
              { name: 'Scikit-learn', role: 'ML Classique', status: 'Actif' },
              { name: 'Pandas / NumPy', role: 'Data Wrangling', status: 'Quotidien' },
              { name: 'FastAPI / Docker', role: 'Déploiement', status: 'Backend' },
            ].map((t) => (
              <div key={t.name} className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="text-xs font-bold text-white font-display">{t.name}</div>
                <div className="text-[10px] text-slate-400 font-mono-code">{t.role}</div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
            <span>Paradigmes: Supervised · Forecast · Clustering</span>
          </div>
        </div>

        {/* Tuile 5 : Métrique d'Ingénierie & Liens (3 cols) */}
        <div className="md:col-span-3 bento-card p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-mono-code text-slate-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>Activité</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl font-bold font-display text-white">
              EPL
            </div>
            <div className="text-xs font-mono-code text-cyan-300">
              École Polytechnique de Lomé
            </div>
            <div className="text-[11px] text-slate-400">
              2ᵉ année Licence Fondamentale
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 mt-3">
            <a
              href="https://github.com/SAKPANI"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between text-xs font-mono-code text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-1.5">
                <Github className="w-4 h-4 text-cyan-400" />
                <span>github.com/SAKPANI</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
