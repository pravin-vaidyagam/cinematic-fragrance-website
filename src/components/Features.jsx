import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // GSAP ScrollTrigger card reveals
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
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const features = [
    {
      icon: 'timer',
      title: '24-Hour Freshness',
      desc: 'Formulated with advanced odor-blocking technology to keep you confident from dusk till dawn.',
    },
    {
      icon: 'shield',
      title: 'Smudge-Proof Performance',
      desc: 'Zero white marks. Zero yellow stains. Just pure, unadulterated fragrance that respects your wardrobe.',
    },
  ];

  return (
    <section
      ref={containerRef}
      className="py-32 bg-background-light dark:bg-background-dark relative overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {features.map((feature, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className="group relative bg-white dark:bg-[#121212] p-12 sm:p-16 rounded-2.5xl border border-gray-100 dark:border-white/[0.02] hover:border-accent/30 dark:hover:border-white/10 transition-all duration-500 hover:-translate-y-2.5 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_-15px_rgba(255,255,255,0.01)] flex flex-col justify-center min-h-[320px]"
            >
              {/* Inner ambient glow */}
              <div className="absolute inset-0 rounded-2.5xl bg-radial-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              {/* Icon */}
              <span className="material-icons text-5xl text-accent mb-8 select-none group-hover:scale-110 group-hover:text-white transition-all duration-500 origin-left">
                {feature.icon}
              </span>

              {/* Headline */}
              <h3 className="font-display text-3xl font-bold text-primary dark:text-white mb-4 tracking-wide">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 dark:text-luxury-muted leading-relaxed font-light text-md">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
