import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function LoginRegister({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'register'
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);

  const containerRef = useRef(null);
  const imagePanelRef = useRef(null);
  const formPanelRef = useRef(null);
  const loginFormRef = useRef(null);
  const registerFormRef = useRef(null);

  // Sync state with URL hash
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#register') {
        setMode('register');
      } else if (hash === '#login') {
        setMode('login');
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Update hash when switching mode programmatically
  const handleModeSwitch = (newMode, e) => {
    e.preventDefault();
    window.location.hash = newMode;
    setMode(newMode);
  };

  useEffect(() => {
    // Run GSAP animations on panel slide & form transitions
    const isRegister = mode === 'register';

    // Slide Panels (MD size up)
    if (window.innerWidth >= 768) {
      gsap.to(imagePanelRef.current, {
        xPercent: isRegister ? 100 : 0,
        duration: 0.8,
        ease: 'power3.inOut',
      });
      gsap.to(formPanelRef.current, {
        xPercent: isRegister ? -100 : 0,
        duration: 0.8,
        ease: 'power3.inOut',
      });
    } else {
      // Mobile reset
      gsap.set([imagePanelRef.current, formPanelRef.current], { xPercent: 0 });
    }

    // Cross-fade Forms and animate fields
    if (isRegister) {
      // Fade out login form
      gsap.to(loginFormRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.4,
        ease: 'power2.out',
        onComplete: () => {
          if (loginFormRef.current) loginFormRef.current.style.display = 'none';
          if (registerFormRef.current) {
            registerFormRef.current.style.display = 'block';
            gsap.fromTo(
              registerFormRef.current,
              { opacity: 0, scale: 0.95 },
              { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }
            );

            // Stagger reveal register inputs
            gsap.fromTo(
              registerFormRef.current.querySelectorAll('.animate-field'),
              { opacity: 0, y: 15 },
              { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }
            );
          }
        },
      });
    } else {
      // Fade out register form
      gsap.to(registerFormRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.4,
        ease: 'power2.out',
        onComplete: () => {
          if (registerFormRef.current) registerFormRef.current.style.display = 'none';
          if (loginFormRef.current) {
            loginFormRef.current.style.display = 'block';
            gsap.fromTo(
              loginFormRef.current,
              { opacity: 0, scale: 0.95 },
              { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }
            );

            // Stagger reveal login inputs
            gsap.fromTo(
              loginFormRef.current.querySelectorAll('.animate-field'),
              { opacity: 0, y: 15 },
              { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }
            );
          }
        },
      });
    }
  }, [mode]);

  useEffect(() => {
    // Initial mount animations
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen relative flex flex-col md:flex-row overflow-hidden bg-background-dark text-white font-sans antialiased"
    >
      {/* ==================== LEFT/RIGHT IMAGE PANEL ==================== */}
      <div
        ref={imagePanelRef}
        className="hidden md:flex md:w-1/2 absolute top-0 bottom-0 left-0 h-full z-20 overflow-hidden bg-black select-none"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105"
          style={{ backgroundImage: "url('/login_bg.png')" }}
        ></div>
        
        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/25"></div>

        {/* Branding Content */}
        <div className="absolute inset-0 flex flex-col justify-between p-16 z-10">
          <div>
            <a
              href="#"
              onClick={() => window.location.hash = ''}
              className="font-display text-2.5xl font-bold tracking-[0.25em] uppercase hover:text-accent transition-colors duration-300"
            >
              SKYE
            </a>
          </div>

          <div className="max-w-md">
            <span className="text-accent uppercase tracking-[0.3em] text-[10px] font-semibold block mb-2">
              Wild Night Edition
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-bold leading-tight mb-5 text-white tracking-wide">
              Own the Night.
            </h1>
            <p className="text-gray-400 font-light leading-relaxed text-sm">
              A fragrance that doesn't ask for attention—it commands it. Experience the perfect harmony of rich cedarwood, dark musk, and spicy black pepper.
            </p>
          </div>

          <div className="text-[10px] text-gray-500 tracking-wider font-light">
            &copy; {new Date().getFullYear()} SKYE. A TATA Product.
          </div>
        </div>
      </div>

      {/* ==================== RIGHT/LEFT FORM PANEL ==================== */}
      <div
        ref={formPanelRef}
        className="w-full md:w-1/2 md:absolute md:top-0 md:bottom-0 md:right-0 md:h-full md:overflow-y-auto flex flex-col justify-center px-6 py-16 sm:px-16 lg:px-24 bg-background-dark border-l border-white/5 z-10"
      >
        <div className="w-full max-w-md mx-auto flex flex-col justify-center min-h-[calc(100vh-8rem)] md:min-h-0">
          
          {/* Back Button */}
          <div className="mb-10">
            <a
              href="#"
              onClick={() => window.location.hash = ''}
              className="group text-xs text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 uppercase tracking-widest"
            >
              <span className="material-icons text-md group-hover:-translate-x-1 transition-transform">
                arrow_back
              </span>
              <span>Back to home</span>
            </a>
          </div>

          <div className="relative w-full">
            {/* ==================== LOGIN FORM ==================== */}
            <div ref={loginFormRef} className="w-full">
              <div className="mb-10 text-left animate-field">
                <h2 className="font-display text-3.5xl font-bold text-white mb-2 tracking-wide">
                  Welcome Back
                </h2>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Enter your credentials to access your account.
                </p>
              </div>

              <form action="#" className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                {/* Email Address */}
                <div className="relative input-group animate-field">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder=" "
                    required
                    autoComplete="off"
                    className="w-full bg-white/[0.015] border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-transparent focus:outline-none focus:border-accent focus:bg-white/[0.03] transition-all duration-300 text-sm"
                  />
                  <label
                    for="email"
                    className="absolute left-4 top-3.5 text-gray-500 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >
                    Email Address
                  </label>
                </div>

                {/* Password */}
                <div className="relative input-group animate-field">
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    placeholder=" "
                    required
                    autoComplete="new-password"
                    className="w-full bg-white/[0.015] border border-white/10 rounded-lg pl-4 pr-12 py-3.5 text-white placeholder-transparent focus:outline-none focus:border-accent focus:bg-white/[0.03] transition-all duration-300 text-sm"
                  />
                  <label
                    for="password"
                    className="absolute left-4 top-3.5 text-gray-500 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-4 top-3.5 text-gray-500 hover:text-white transition-colors"
                  >
                    <span className="material-icons text-lg">
                      {showLoginPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>

                {/* Remember Me / Forgot Pass */}
                <div className="flex items-center justify-between text-xs sm:text-sm animate-field">
                  <label className="flex items-center space-x-2 text-gray-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="rounded bg-white/[0.02] border-white/10 focus:ring-0 focus:ring-offset-0 focus:outline-none w-4 h-4 cursor-pointer"
                    />
                    <span className="hover:text-white transition-colors">Remember me</span>
                  </label>
                  <a href="#" className="text-accent hover:text-white transition-colors font-medium">
                    Forgot Password?
                  </a>
                </div>

                {/* Submit */}
                <div className="pt-2 animate-field">
                  <button
                    type="submit"
                    className="w-full bg-white text-black py-4 rounded-lg font-bold text-xs uppercase tracking-widest glow-btn hover:scale-[1.01] active:scale-95 transition-transform duration-300"
                  >
                    Sign In
                  </button>
                </div>

                {/* Divider */}
                <div className="flex items-center justify-between py-2 animate-field">
                  <div className="w-[43%] h-[1px] bg-white/10"></div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                    or
                  </span>
                  <div className="w-[43%] h-[1px] bg-white/10"></div>
                </div>

                {/* Social logins */}
                <div className="grid grid-cols-2 gap-4 animate-field">
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 bg-white/[0.015] hover:bg-white/[0.04] border border-white/10 rounded-lg py-3 text-xs uppercase tracking-wider text-gray-300 hover:text-white transition-all hover:scale-[1.02]"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.111 4.114a5.724 5.724 0 0 1-5.718-5.722 5.724 5.724 0 0 1 5.718-5.722c1.478 0 2.82.508 3.867 1.347l3.224-3.224C19.144 3.42 15.932 2.25 12.24 2.25 6.845 2.25 2.25 6.845 2.25 12.24s4.595 9.99 9.99 9.99c6.438 0 9.878-4.526 9.878-9.88 0-.662-.054-1.282-.162-1.855H12.24Z" />
                    </svg>
                    <span>Google</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 bg-white/[0.015] hover:bg-white/[0.04] border border-white/10 rounded-lg py-3 text-xs uppercase tracking-wider text-gray-300 hover:text-white transition-all hover:scale-[1.02]"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10Z" />
                    </svg>
                    <span>Facebook</span>
                  </button>
                </div>
              </form>

              {/* Toggle to register */}
              <div className="mt-10 text-center text-sm text-gray-500 animate-field">
                Don't have an account?{' '}
                <a
                  href="#register"
                  onClick={(e) => handleModeSwitch('register', e)}
                  className="text-accent hover:text-white hover:underline transition-all font-semibold"
                >
                  Create account
                </a>
              </div>
            </div>

            {/* ==================== REGISTER FORM ==================== */}
            <div ref={registerFormRef} className="w-full hidden">
              <div className="mb-8 text-left animate-field">
                <h2 className="font-display text-3.5xl font-bold text-white mb-2 tracking-wide">
                  Create Account
                </h2>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Join SKYE to experience the wild side.
                </p>
              </div>

              <form action="#" className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                {/* Full Name */}
                <div className="relative input-group animate-field">
                  <input
                    type="text"
                    id="fullname"
                    name="fullname"
                    placeholder=" "
                    required
                    className="w-full bg-white/[0.015] border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-transparent focus:outline-none focus:border-accent focus:bg-white/[0.03] transition-all duration-300 text-sm"
                  />
                  <label
                    for="fullname"
                    className="absolute left-4 top-3.5 text-gray-500 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >
                    Full Name
                  </label>
                </div>
                {/* Email Address */}
                <div className="relative input-group animate-field">
                  <input
                    type="email"
                    id="reg-email"
                    name="email"
                    placeholder=" "
                    required
                    autoComplete="off"
                    className="w-full bg-white/[0.015] border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-transparent focus:outline-none focus:border-accent focus:bg-white/[0.03] transition-all duration-300 text-sm"
                  />
                  <label
                    for="reg-email"
                    className="absolute left-4 top-3.5 text-gray-500 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >
                    Email Address
                  </label>
                </div>

                {/* Password */}
                <div className="relative input-group animate-field">
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    id="reg-password"
                    name="password"
                    placeholder=" "
                    required
                    autoComplete="new-password"
                    className="w-full bg-white/[0.015] border border-white/10 rounded-lg pl-4 pr-12 py-3.5 text-white placeholder-transparent focus:outline-none focus:border-accent focus:bg-white/[0.03] transition-all duration-300 text-sm"
                  />
                  <label
                    for="reg-password"
                    className="absolute left-4 top-3.5 text-gray-500 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    className="absolute right-4 top-3.5 text-gray-500 hover:text-white transition-colors"
                  >
                    <span className="material-icons text-lg">
                      {showRegPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>

                {/* Confirm Password */}
                <div className="relative input-group animate-field">
                  <input
                    type={showRegConfirmPassword ? 'text' : 'password'}
                    id="reg-confirm-password"
                    name="confirm-password"
                    placeholder=" "
                    required
                    autoComplete="new-password"
                    className="w-full bg-white/[0.015] border border-white/10 rounded-lg pl-4 pr-12 py-3.5 text-white placeholder-transparent focus:outline-none focus:border-accent focus:bg-white/[0.03] transition-all duration-300 text-sm"
                  />
                  <label
                    for="reg-confirm-password"
                    className="absolute left-4 top-3.5 text-gray-500 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >
                    Confirm Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                    className="absolute right-4 top-3.5 text-gray-500 hover:text-white transition-colors"
                  >
                    <span className="material-icons text-lg">
                      {showRegConfirmPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>

                {/* Terms Agreement */}
                <div className="flex items-start text-xs sm:text-sm pt-1 animate-field">
                  <label className="flex items-start space-x-2 text-gray-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      className="rounded bg-white/[0.02] border-white/10 focus:ring-0 focus:ring-offset-0 focus:outline-none w-4 h-4 cursor-pointer mt-0.5"
                    />
                    <span className="hover:text-white transition-colors leading-tight">
                      I agree to the{' '}
                      <a href="#" className="text-accent hover:underline">
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a href="#" className="text-accent hover:underline">
                        Privacy Policy
                      </a>
                    </span>
                  </label>
                </div>

                {/* Submit */}
                <div className="pt-2 animate-field">
                  <button
                    type="submit"
                    className="w-full bg-white text-black py-4 rounded-lg font-bold text-xs uppercase tracking-widest glow-btn hover:scale-[1.01] active:scale-95 transition-transform duration-300"
                  >
                    Register
                  </button>
                </div>
              </form>

              {/* Toggle to Login */}
              <div className="mt-8 text-center text-sm text-gray-500 animate-field">
                Already have an account?{' '}
                <a
                  href="#login"
                  onClick={(e) => handleModeSwitch('login', e)}
                  className="text-accent hover:text-white hover:underline transition-all font-semibold"
                >
                  Sign In
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
