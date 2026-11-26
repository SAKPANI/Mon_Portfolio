import React, { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const HeroDark: React.FC = () => {
  useEffect(() => {
    const tl = gsap.timeline();
    tl.from('.hero-title', { y: 40, opacity: 0, duration: 1.2, ease: 'power3.out' })
      .from('.hero-sub', { y: 20, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6');
    gsap.to('.scroll-indicator', {
      y: 12,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      duration: 1,
    });
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0.55)),url('/images/ma_photo.jpeg')",
      }}
    >
      <div className="max-w-4xl text-center px-6">
        <h1 className="hero-title text-5xl md:text-7xl font-extrabold text-[#F5F4F0] tracking-tight">
          APPRENDRE. CONSTRUIRE. INNOVER.
        </h1>
        <p className="hero-sub mt-6 text-xl text-[#B5B5B5] font-medium">
          Je suis <span className="text-[#2563EB]">SAKPANI Paguiyedou</span>, étudiant en Intelligence Artificielle &amp; Big Data.
        </p>
        <div className="mt-12 flex gap-4 justify-center">
          <a href="#projects" className="px-8 py-3 rounded-xl border border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB]/10 transition">
            Voir les projets
          </a>
          <a href="#contact" className="px-8 py-3 rounded-xl bg-[#2563EB]/20 text-[#2563EB] hover:bg-[#2563EB]/30 transition">
            Me contacter
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator flex flex-col items-center">
        <ArrowDown className="w-6 h-6 text-[#B5B5B5]" />
        <span className="text-xs text-[#B5B5B5] mt-1">Faire défiler</span>
      </div>
    </section>
  );
};
