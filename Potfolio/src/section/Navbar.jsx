import { useState, useEffect } from 'react';
import { navLinks } from '../constants/index.mjs';
import Magnetic from '../components/Magnetic';

const NavItems = ({ onClick = () => { } }) => (
  <ul className="nav-ul">
    {navLinks.map((item) => (
      <li key={item.id} className="nav-li">
        <Magnetic>
          <a href={item.href} className="nav-li_a" onClick={onClick}>
            {item.name}
          </a>
        </Magnetic>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/5 py-3' : 'bg-transparent py-5'}`}>
      {/* Scroll Progress Bar */}
      <div className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-primary via-accent to-primary z-[60] transition-all duration-150 ease-out shadow-[0_0_15px_#6366f1]" style={{ width: `${scrollProgress}%` }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-10">

        <div className="flex justify-between items-center">
          <a href="/" className="group flex items-center gap-2">
            <span className="text-white font-bold text-2xl tracking-tighter group-hover:text-primary transition-colors">
              Divyansh<span className="text-primary italic group-hover:text-white">.code</span>
            </span>
          </a>

          <button
            onClick={toggleMenu}
            className="text-white/70 hover:text-white focus:outline-none sm:hidden flex p-2 rounded-xl bg-white/5 border border-white/5"
            aria-label="Toggle menu">
            <img src={isOpen ? 'assets/close.svg' : 'assets/menu.svg'} alt="toggle" className="w-6 h-6 invert" />
          </button>

          <nav className="sm:flex hidden">
            <NavItems />
          </nav>
        </div>
      </div>

      <div className={`nav-sidebar ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'} transition-all duration-500 ease-in-out`}>
        <nav className="p-8">
          <NavItems onClick={closeMenu} />
        </nav>
      </div>
    </header>
  );
};


export default Navbar;