import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function OlfactoryJourney() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Header Animation
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );

    // Cards Animation
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  const addToCardsRef = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const notes = [
    {
      title: 'Top Notes',
      icon: 'air',
      ingredients: 'Spicy Black Pepper, Bergamot',
      desc: 'The initial burst that commands attention.',
    },
    {
      title: 'Heart Notes',
      icon: 'favorite_border',
      ingredients: 'Rich Cedarwood, Vetiver',
      desc: 'The core identity, deep and resonant.',
    },
    {
      title: 'Base Notes',
      icon: 'anchor',
      ingredients: 'Dark Musk, Amber',
      desc: 'The lingering trail that lasts until dawn.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-32 bg-white dark:bg-[#0D0D0D] relative border-t border-b border-gray-100 dark:border-gray-900 overflow-hidden"
      id="notes"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header */}
        <div ref={headerRef} className="text-center mb-24">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-primary dark:text-white mb-4 tracking-wide">
            Olfactory Journey
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm uppercase tracking-[0.25em] font-medium">
            Discover the layers of Wild Night
          </p>
        </div>

        {/* Notes Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {notes.map((note, idx) => (
            <div
              key={idx}
              ref={addToCardsRef}
              className="group relative bg-[#FBFBFB] dark:bg-[#121212] p-10 rounded-2xl border border-gray-100 dark:border-white/[0.03] hover:border-accent/40 dark:hover:border-white/15 transition-all duration-500 hover:-translate-y-3 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(255,255,255,0.02)]"
            >
              {/* Card Glow Highlight */}
              <div className="absolute inset-0 rounded-2xl bg-radial-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              {/* Icon Container */}
              <div className="w-20 h-20 mx-auto bg-gray-50 dark:bg-white/[0.02] rounded-full flex items-center justify-center mb-8 border border-gray-100 dark:border-white/[0.05] group-hover:border-white/10 group-hover:scale-110 shadow-sm group-hover:shadow-md transition-all duration-500">
                <span className="material-icons text-3xl text-gray-400 dark:text-gray-500 group-hover:text-white transition-colors duration-500">
                  {note.icon}
                </span>
              </div>

              {/* Title & Detail */}
              <h3 className="font-display text-2.5xl font-semibold mb-3 text-primary dark:text-white text-center">
                {note.title}
              </h3>
              <p className="text-gray-600 dark:text-luxury-muted mb-4 font-semibold uppercase tracking-widest text-xs text-center">
                {note.ingredients}
              </p>
              <p className="text-sm text-gray-400 dark:text-luxury-muted font-light text-center leading-relaxed max-w-xs mx-auto">
                {note.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
