import { useState, useEffect } from 'react';
import Hero from './section/Hero'
import Navbar from './section/Navbar'
import About from './section/About'
import Projects from './section/Projects'
import Experience from './section/Experience'
import Education from './section/Education'
import Skills from './section/Skills'
import Contact from './section/Contact'
import Footer from './section/Footer'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsPointer(window.getComputedStyle(e.target).cursor === 'pointer');
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/50 pointer-events-none z-[9999] transition-transform duration-150 ease-out hidden md:flex items-center justify-center translate-x-[-50%] translate-y-[-50%]"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `translate(-50%, -50%) scale(${isPointer ? 1.5 : 1})`,
      }}
    >
      <div className={`w-1 h-1 bg-primary rounded-full transition-all duration-300 ${isPointer ? 'scale-[2] shadow-glow' : 'scale-100'}`} />
    </div>
  );
};


const App = () => {
  return (
    <main className="relative min-h-screen bg-black-pure text-white font-generalsans selection:bg-primary/30">
      <CustomCursor />

      {/* Dynamic Background Aura Effects */}
      <div className="bg-aura" />

      <div className="relative z-10 transition-all duration-700">
        <Navbar />
        <div className="flex flex-col gap-0 overflow-hidden">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </div>
        <Footer />
      </div>
    </main>
  );
};


export default App