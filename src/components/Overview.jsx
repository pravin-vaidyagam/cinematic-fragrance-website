import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Overview() {
  const sectionRef = useRef(null);
  const elementsRef = useRef([]);

  useEffect(() => {
    // GSAP ScrollTrigger Animation
    gsap.fromTo(
      elementsRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%', // start when top of section is 80% from top of viewport
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !elementsRef.current.includes(el)) {
      elementsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-32 bg-background-light dark:bg-background-dark relative flex items-center justify-center overflow-hidden"
      id="overview"
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-glow opacity-50 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span
          ref={addToRefs}
          className="text-accent uppercase tracking-[0.35em] text-xs font-semibold block mb-4"
        >
          The Essence
        </span>
        <h2
          ref={addToRefs}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-4 mb-8 text-primary dark:text-white tracking-wide"
        >
          A Symphony of Boldness
        </h2>
        <p
          ref={addToRefs}
          className="text-md sm:text-lg md:text-xl text-gray-600 dark:text-luxury-muted font-light leading-relaxed mb-12 max-w-2xl mx-auto"
        >
          SKYE Wild Night is not just a fragrance; it's a statement. Crafted with premium ingredients, it delivers a powerful, woody aroma that lingers. Designed to leave a lasting impression, it balances raw masculinity with refined elegance.
        </p>
        <div
          ref={addToRefs}
          className="w-24 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"
        ></div>
      </div>
    </section>
  );
}
