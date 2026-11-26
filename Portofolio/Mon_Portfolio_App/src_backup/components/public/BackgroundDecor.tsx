import React from 'react'

export const BackgroundDecor: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Grille mathématique matricielle */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* Halos de lumière diffuse atmosphérique */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full mesh-glow-cyan blur-[120px]" />
      <div className="absolute top-1/3 -right-40 w-[550px] h-[550px] rounded-full mesh-glow-purple blur-[140px]" />
      <div className="absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full mesh-glow-cyan blur-[160px] opacity-40" />

      {/* Marqueurs discrets de coordonnées cartésiennes d'observatoire */}
      <div className="hidden lg:block absolute top-28 left-8 font-mono-code text-[10px] text-slate-700 tracking-widest select-none">
        DIM: 3D // LATENT_SPACE: UMAP_PROJECTED
      </div>
      <div className="hidden lg:block absolute bottom-12 right-8 font-mono-code text-[10px] text-slate-700 tracking-widest select-none">
        SAMPLING_FREQ: 60Hz // TENSOR_SHAPE: [75, 3]
      </div>
    </div>
  )
}
