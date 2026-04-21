import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Hero from './section/Hero'
import Navbar from './section/Navbar'
import About from './section/About'
import Projects from './section/Projects'
import Experience from './section/Experience'
import Education from './section/Education'
import Skills from './section/Skills'
import Contact from './section/Contact'
import Footer from './section/Footer'
import useScrollAnimation from './hooks/useScrollAnimation'

const CustomCursor = () => {
  const cursorRingRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const ring = cursorRingRef.current;
    const dot = cursorDotRef.current;
    if (!ring || !dot) return;

    // Let GSAP own the full transform matrix — centering via xPercent/yPercent
    gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });

    // quickTo for spring-based tracking with zero React re-renders
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.65, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.65, ease: 'power3.out' });
    const xDot  = gsap.quickTo(dot,  'x', { duration: 0.08, ease: 'none' });
    const yDot  = gsap.quickTo(dot,  'y', { duration: 0.08, ease: 'none' });

    const onMouseMove = (e) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const isPointer = window.getComputedStyle(e.target).cursor === 'pointer';
      gsap.to(ring, {
        scale: isPointer ? 1.8 : 1,
        borderColor: isPointer ? '#10b981' : 'rgba(99,102,241,0.5)',
        boxShadow: isPointer ? '0 0 20px rgba(16,185,129,0.4)' : 'none',
        duration: 0.25,
        ease: 'power2.out',
      });
      gsap.to(dot, {
        scale: isPointer ? 2.5 : 1,
        backgroundColor: isPointer ? '#10b981' : '#6366f1',
        duration: 0.25,
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <>
      {/* Outer lagging ring — GSAP controls full transform, no inline style needed */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/50 pointer-events-none z-[9998] hidden md:block"
      />
      {/* Inner precise dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-primary pointer-events-none z-[9999] hidden md:block"
      />
    </>
  );
};


const App = () => {
  // Register smooth scroll-reveal for all section-level elements
  useScrollAnimation('.scroll-reveal');

  return (
    <main className="relative min-h-screen text-white font-generalsans selection:bg-primary/30 overflow-hidden">
      <div className="bg-vignette" />
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <CustomCursor />

      {/* Dynamic Background Aura Effects */}
      <div className="bg-aura" />

      <div className="relative z-10 transition-all duration-700">
        <Navbar />
        <div className="flex flex-col gap-0 overflow-hidden">
          <Hero />
          <div className="scroll-reveal"><About /></div>
          <Skills />
          <div className="scroll-reveal"><Projects /></div>
          <div className="scroll-reveal"><Experience /></div>
          <div className="scroll-reveal"><Education /></div>
          <div className="scroll-reveal"><Contact /></div>
        </div>
        <Footer />
      </div>
    </main>
  );
};


export default App