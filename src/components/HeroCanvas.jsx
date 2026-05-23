import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const FRAME_COUNT = 240;

const getFrameUrl = (index) => {
  return `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;
};

export default function HeroCanvas() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const preloaderRef = useRef(null);
  const glowRef = useRef(null);
  
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isFogHidden, setIsFogHidden] = useState(false);
  
  const imagesRef = useRef([]);
  const animationFrameId = useRef(null);
  const frameIndexRef = useRef(0);
  const isStartedRef = useRef(false);

  // Resize handler
  const resizeCanvas = (canvas, images) => {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame(canvas, images[frameIndexRef.current]);
  };

  const drawFrame = (canvas, img) => {
    if (!canvas || !img) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio); // cover

    const centerShiftX = (canvas.width - img.width * ratio) / 2;
    const centerShiftY = (canvas.height - img.height * ratio) / 2;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShiftX,
      centerShiftY,
      img.width * ratio,
      img.height * ratio
    );
  };

  const startAnimation = () => {
    if (isStartedRef.current) return;
    isStartedRef.current = true;

    // Fade out preloader
    gsap.to(preloaderRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      onComplete: () => {
        setIsLoading(false);
      },
    });

    const fps = 240;
    const fpsInterval = 1000 / fps;
    let then = Date.now();

    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);

      const now = Date.now();
      const elapsed = now - then;

      if (elapsed > fpsInterval) {
        then = now - (elapsed % fpsInterval);

        frameIndexRef.current++;

        if (frameIndexRef.current >= FRAME_COUNT - 1) {
          frameIndexRef.current = FRAME_COUNT - 1;
          drawFrame(canvasRef.current, imagesRef.current[frameIndexRef.current]);
          
          // Complete animation - fade out the fog
          setIsFogHidden(true);
          cancelAnimationFrame(animationFrameId.current);
          return;
        }

        drawFrame(canvasRef.current, imagesRef.current[frameIndexRef.current]);
      }
    };

    animate();
  };

  const resetAnimation = () => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }
    
    frameIndexRef.current = 0;
    isStartedRef.current = false;
    setIsFogHidden(false);
    setIsLoading(true);
    setLoadingProgress(0);

    // Fade in preloader back for transition
    gsap.set(preloaderRef.current, { opacity: 1 });
    
    // Quick load check if images are already cached
    preloadImages();
  };

  const preloadImages = () => {
    let loadedCount = 0;
    imagesRef.current = [];

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        loadedCount++;
        const progress = Math.round((loadedCount / FRAME_COUNT) * 100);
        setLoadingProgress(progress);

        // Draw first frame immediately
        if (i === 1 && canvasRef.current) {
          drawFrame(canvasRef.current, img);
        }

        // Start animating when 15% of frames are loaded to ensure buffer
        if (loadedCount === Math.floor(FRAME_COUNT * 0.15) && !isStartedRef.current) {
          startAnimation();
        }
      };
      imagesRef.current.push(img);
    }
  };

  useEffect(() => {
    preloadImages();

    const handleResize = () => resizeCanvas(canvasRef.current, imagesRef.current);
    window.addEventListener('resize', handleResize);
    window.addEventListener('resetHeroAnimation', resetAnimation);

    // Mouse-move parallax effect
    const handleMouseMove = (e) => {
      if (window.innerWidth < 768) return;
      const { clientX, clientY } = e;
      const xOffset = (clientX / window.innerWidth) - 0.5;
      const yOffset = (clientY / window.innerHeight) - 0.5;

      gsap.to(canvasRef.current, {
        x: xOffset * 15,
        y: yOffset * 15,
        duration: 1.5,
        ease: 'power2.out',
      });

      gsap.to(glowRef.current, {
        x: -xOffset * 25,
        y: -yOffset * 25,
        duration: 1.5,
        ease: 'power2.out',
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    // Initial resize call
    setTimeout(() => {
      if (canvasRef.current) {
        resizeCanvas(canvasRef.current, imagesRef.current);
      }
    }, 100);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('resetHeroAnimation', resetAnimation);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="scroll-container"
      className={`smoke-overlay bg-background-dark w-full min-h-screen ${
        isFogHidden ? 'fog-hidden' : ''
      }`}
    >
      {/* Luxury Loading Screen */}
      {isLoading && (
        <div
          ref={preloaderRef}
          className="absolute inset-0 bg-background-dark z-50 flex flex-col justify-center items-center px-4"
        >
          <div className="text-center max-w-sm w-full">
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.3em] text-white uppercase mb-1 glow-text animate-pulse">
              SKYE
            </h2>
            <p className="text-xs uppercase tracking-[0.4em] text-silver-dark mb-12">
              Wild Night Edition
            </p>
            
            {/* Minimalist Premium Progress Bar */}
            <div className="w-full h-[1px] bg-white/10 rounded-full overflow-hidden relative mb-4">
              <div
                className="h-full bg-white transition-all duration-300 ease-out"
                style={{ width: `${loadingProgress}%` }}
              ></div>
            </div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-silver-dark font-light">
              Loading {loadingProgress}%
            </div>
          </div>
        </div>
      )}

      {/* Cinematic Radial Glow behind product */}
      <div
        ref={glowRef}
        className="absolute inset-0 pointer-events-none z-10 opacity-30 mix-blend-screen scale-110"
        style={{
          background: 'radial-gradient(circle at center, rgba(30, 64, 175, 0.4) 0%, rgba(139, 92, 246, 0.15) 45%, rgba(0, 0, 0, 0) 70%)',
          filter: 'blur(60px)',
          willChange: 'transform',
        }}
      ></div>

      {/* Hero Content Canvas */}
      <canvas ref={canvasRef} id="scroll-canvas" className="w-full h-full" />
    </div>
  );
}
