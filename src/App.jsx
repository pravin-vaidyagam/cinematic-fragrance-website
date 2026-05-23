import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import Components
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import Overview from './components/Overview';
import OlfactoryJourney from './components/OlfactoryJourney';
import Lifestyle from './components/Lifestyle';
import Features from './components/Features';
import Verdict from './components/Verdict';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

// Import Pages
import LoginRegister from './pages/LoginRegister';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [currentPath, setCurrentPath] = useState('home'); // 'home', 'login', 'register'

  // Hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#login') {
        setCurrentPath('login');
      } else if (hash === '#register') {
        setCurrentPath('register');
      } else {
        setCurrentPath('home');
      }
    };

    // Initial check
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Window scroll reset & ScrollTrigger refresh when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, [currentPath]);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    // Only initialize smooth scroll if we are on the Home landing page
    if (currentPath !== 'home') return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // cinematic custom ease
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    // Synchronize Lenis scrolling with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Custom requestAnimationFrame loop for GSAP and Lenis
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, [currentPath]);

  if (currentPath === 'login') {
    return <LoginRegister initialMode="login" />;
  }

  if (currentPath === 'register') {
    return <LoginRegister initialMode="register" />;
  }

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white select-none">
      {/* Fixed Glassmorphic Navigation Bar */}
      <Navbar />

      {/* Hero Canvas Animation Section */}
      <HeroCanvas />

      {/* Main Website Content (relative z-20 to scroll over the canvas) */}
      <div className="relative z-20 bg-background-light dark:bg-background-dark">
        {/* Overview Detail */}
        <Overview />

        {/* Notes (Top, Heart, Base) */}
        <OlfactoryJourney />

        {/* Lifestyle Moody Grid */}
        <Lifestyle />

        {/* Dynamic features details */}
        <Features />

        {/* Verdict reviews section */}
        <Verdict />

        {/* Call to Action */}
        <CallToAction />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
