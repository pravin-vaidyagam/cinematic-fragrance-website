import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Verdict() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const reviewsRef = useRef([]);

  useEffect(() => {
    // Title reveal
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );

    // Reviews staggered reveal
    gsap.fromTo(
      reviewsRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !reviewsRef.current.includes(el)) {
      reviewsRef.current.push(el);
    }
  };

  const reviews = [
    {
      stars: 5,
      hasHalf: false,
      text: '"The perfect companion for a night out. It has a presence without being overpowering."',
      author: 'James D.',
    },
    {
      stars: 5,
      hasHalf: false,
      text: '"I\'ve switched completely. The longevity is incredible. I put it on at 8 PM and still catch hints of it the next morning."',
      author: 'Michael S.',
      hasBorder: true,
    },
    {
      stars: 4,
      hasHalf: true,
      text: '"Masculine, sophisticated, and dark. Exactly what the packaging promises."',
      author: 'Alex T.',
    },
  ];

  return (
    <section
      ref={containerRef}
      className="py-32 bg-white dark:bg-black border-y border-gray-100 dark:border-gray-900 relative overflow-hidden"
      id="reviews"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header */}
        <h2
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl font-bold text-center text-primary dark:text-white mb-24 tracking-wide"
        >
          The Verdict
        </h2>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className={`text-center p-10 sm:p-12 transition-all duration-300 hover:bg-gray-50/50 dark:hover:bg-white/[0.01] ${
                rev.hasBorder
                  ? 'border-y md:border-y-0 md:border-x border-gray-100 dark:border-gray-900'
                  : ''
              }`}
            >
              {/* Star Rating */}
              <div className="flex justify-center text-amber-500 dark:text-amber-400 mb-6 select-none">
                {[...Array(rev.stars)].map((_, i) => (
                  <span key={i} className="material-icons text-xl">star</span>
                ))}
                {rev.hasHalf && <span className="material-icons text-xl">star_half</span>}
              </div>

              {/* Quote */}
              <p className="text-gray-700 dark:text-luxury-muted italic mb-8 font-display text-lg leading-relaxed max-w-sm mx-auto">
                {rev.text}
              </p>

              {/* Author */}
              <p className="font-semibold text-primary dark:text-white uppercase tracking-[0.2em] text-xs">
                - {rev.author}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
