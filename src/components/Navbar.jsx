import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Navbar() {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // GSAP Slide down entrance animation on mount
    gsap.fromTo(
      navRef.current,
      { yPercent: -100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.5 }
    );

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Dispatch a custom event to trigger canvas replay if we're on the home page
    const event = new CustomEvent('resetHeroAnimation');
    window.dispatchEvent(event);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/40 backdrop-blur-[12px] border-b border-white/5 shadow-2xl shadow-black/30 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a
              onClick={handleLogoClick}
              className="font-display text-2.5xl font-bold tracking-[0.25em] text-white hover:text-accent transition-colors duration-300 uppercase cursor-pointer"
              href="#"
            >
              SKYE
            </a>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-12">
            <a
              className="text-xs font-semibold uppercase tracking-widest text-gray-300 hover:text-white hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300"
              href="#overview"
            >
              The Scent
            </a>
            <a
              className="text-xs font-semibold uppercase tracking-widest text-gray-300 hover:text-white hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300"
              href="#notes"
            >
              Notes
            </a>
            <a
              className="text-xs font-semibold uppercase tracking-widest text-gray-300 hover:text-white hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300"
              href="#lifestyle"
            >
              Lifestyle
            </a>
            <a
              className="text-xs font-semibold uppercase tracking-widest text-gray-300 hover:text-white hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300"
              href="#reviews"
            >
              Reviews
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-10">
            <a
              href="#login"
              className="text-xs font-semibold text-gray-300 hover:text-white hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300 uppercase tracking-widest"
            >
              Sign In
            </a>
            <button
              onClick={() => window.location.href = '#login'}
              className="bg-white text-black px-6 py-2.5 rounded-full text-xs font-bold hover:bg-silver transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_12px_rgba(255,255,255,0.1)] hover:shadow-[0_4px_20px_rgba(255,255,255,0.25)] uppercase tracking-wider"
            >
              Shop Now
            </button>
            <button className="md:hidden text-white hover:text-gray-300 transition-colors focus:outline-none">
              <span className="material-icons text-2xl">menu</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
