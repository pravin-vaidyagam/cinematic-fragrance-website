import React from 'react';

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const event = new CustomEvent('resetHeroAnimation');
    window.dispatchEvent(event);
  };

  return (
    <footer className="bg-white dark:bg-black border-t border-gray-100 dark:border-gray-900/60 pt-24 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16 mb-20">
          
          {/* Logo & Slogan */}
          <div className="col-span-1">
            <span
              onClick={handleScrollToTop}
              className="font-display text-3xl font-bold tracking-[0.2em] text-primary dark:text-white uppercase block mb-6 cursor-pointer hover:text-accent transition-colors duration-300"
            >
              SKYE
            </span>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-light">
              A TATA Product redefining modern masculinity through scent.
            </p>
          </div>

          {/* Column 1 - Shop */}
          <div>
            <h4 className="font-semibold text-primary dark:text-white uppercase tracking-[0.2em] mb-6 text-xs">
              Shop
            </h4>
            <ul className="space-y-4">
              <li>
                <a className="text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-white transition-colors duration-300 text-sm font-light" href="#">
                  All Products
                </a>
              </li>
              <li>
                <a className="text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-white transition-colors duration-300 text-sm font-light" href="#">
                  Wild Night
                </a>
              </li>
              <li>
                <a className="text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-white transition-colors duration-300 text-sm font-light" href="#">
                  Gift Sets
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 - Support */}
          <div>
            <h4 className="font-semibold text-primary dark:text-white uppercase tracking-[0.2em] mb-6 text-xs">
              Support
            </h4>
            <ul className="space-y-4">
              <li>
                <a className="text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-white transition-colors duration-300 text-sm font-light" href="#">
                  Contact Us
                </a>
              </li>
              <li>
                <a className="text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-white transition-colors duration-300 text-sm font-light" href="#">
                  FAQ
                </a>
              </li>
              <li>
                <a className="text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-white transition-colors duration-300 text-sm font-light" href="#">
                  Shipping & Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Follow Us */}
          <div>
            <h4 className="font-semibold text-primary dark:text-white uppercase tracking-[0.2em] mb-6 text-xs">
              Follow Us
            </h4>
            <div className="flex space-x-6">
              <a
                className="text-gray-400 hover:text-primary dark:hover:text-white hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
                href="#"
                aria-label="Instagram"
              >
                <span className="material-icons text-xl">camera_alt</span>
              </a>
              <a
                className="text-gray-400 hover:text-primary dark:hover:text-white hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
                href="#"
                aria-label="Facebook"
              >
                <span className="material-icons text-xl">facebook</span>
              </a>
              <a
                className="text-gray-400 hover:text-primary dark:hover:text-white hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
                href="#"
                aria-label="YouTube"
              >
                <span className="material-icons text-xl">play_circle_filled</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 dark:border-gray-900/60 pt-10 flex flex-col md:flex-row justify-between items-center text-xs font-light text-gray-400 dark:text-gray-500">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} SKYE. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <a className="hover:text-primary dark:hover:text-white transition-colors duration-300" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-primary dark:hover:text-white transition-colors duration-300" href="#">
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
