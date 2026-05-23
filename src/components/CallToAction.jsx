import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CallToAction() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    // Reveal text elements on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
    });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }
    )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        btnRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-44 relative bg-background-dark overflow-hidden flex items-center justify-center min-h-[60vh]"
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-15 mix-blend-overlay scale-105"
        style={{ pointerEvents: 'none' }}
      ></div>
      
      {/* Dynamic Radial Glow */}
      <div className="absolute inset-0 bg-radial-glow opacity-40 pointer-events-none"></div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h2
          ref={titleRef}
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-wide"
        >
          Own the Night.
        </h2>
        <p
          ref={subRef}
          className="text-lg sm:text-xl text-gray-300 mb-12 font-light tracking-wide max-w-xl mx-auto"
        >
          Elevate your presence with SKYE Wild Night.
        </p>
        <div ref={btnRef} className="inline-block">
          <button
            onClick={() => window.location.href = '#login'}
            className="bg-white text-black px-12 py-5 rounded-full font-bold text-sm sm:text-md uppercase tracking-[0.25em] hover:bg-silver hover:-translate-y-1 active:translate-y-0 transition-all duration-300 shadow-xl hover:shadow-[0_10px_30px_rgba(255,255,255,0.25)]"
          >
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
}
