import React, { useState, useEffect } from 'react';
import logoo from './assets/logoo.png';
import { Link } from 'react-router-dom';
import Home from './Home';

function Hello() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="relative w-full max-w-[1400px] mx-auto z-50 mt-10">
      <div className="bg-white rounded-full shadow-lg px-6 py-3 md:px-8 md:py-4 flex items-center justify-between w-full relative z-50 transition-all duration-300">
        
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0 cursor-pointer z-50">
          <img src={logoo} alt="Logo" className="h-10 w-60" />
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-gray-700 font-medium text-[15px] z-50">
          <Link to="/home" className="text-nexus-yellow hover:text-yellow-500 transition-colors z-50">Home</Link>
          <Link to="/about" className="hover:text-nexus-yellow transition-colors z-50">About Us</Link>

          {/* Web Design Dropdown */}
          <div className="relative group z-50">
            <button className="flex items-center gap-1 text-gray-700 hover:text-nexus-yellow transition-colors focus:outline-none z-50">
              Web Design <i className="fa-solid fa-chevron-down text-xs pt-0.5 transition-colors"></i>
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top translate-y-2 group-hover:translate-y-0 overflow-hidden z-50">
              <Link to="/web-design/ui-ux" className="block px-4 py-3 hover:bg-gray-50 hover:text-nexus-yellow text-sm z-50">UI/UX Design</Link>
              <Link to="/web-design/frontend" className="block px-4 py-3 hover:bg-gray-50 hover:text-nexus-yellow text-sm z-50">Frontend Dev</Link>
              <Link to="/web-design/ecommerce" className="block px-4 py-3 hover:bg-gray-50 hover:text-nexus-yellow text-sm z-50">Ecommerce</Link>
            </div>
          </div>

          {/* Digital Marketing Dropdown */}
          <div className="relative group z-50">
            <button className="flex items-center gap-1 text-gray-700 hover:text-nexus-yellow transition-colors focus:outline-none z-50">
              Digital Marketing <i className="fa-solid fa-chevron-down text-xs pt-0.5 transition-colors"></i>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top translate-y-2 group-hover:translate-y-0 overflow-hidden z-50">
              <Link to="/marketing/seo" className="block px-4 py-3 hover:bg-gray-50 hover:text-nexus-yellow text-sm z-50">SEO Optimization</Link>
              <Link to="/marketing/social" className="block px-4 py-3 hover:bg-gray-50 hover:text-nexus-yellow text-sm z-50">Social Media</Link>
              <Link to="/marketing/content" className="block px-4 py-3 hover:bg-gray-50 hover:text-nexus-yellow text-sm z-50">Content Strategy</Link>
            </div>
          </div>

          {/* Branding Dropdown */}
          <div className="relative group z-50">
            <button className="flex items-center gap-1 text-gray-700 hover:text-nexus-yellow transition-colors focus:outline-none z-50">
              Branding <i className="fa-solid fa-chevron-down text-xs pt-0.5 transition-colors"></i>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top translate-y-2 group-hover:translate-y-0 overflow-hidden z-50">
              <Link to="/branding/logo" className="block px-4 py-3 hover:bg-gray-50 hover:text-nexus-yellow text-sm z-50">Logo Design</Link>
              <Link to="/branding/identity" className="block px-4 py-3 hover:bg-gray-50 hover:text-nexus-yellow text-sm z-50">Identity</Link>
            </div>
          </div>

          <Link to="/work" className="hover:text-nexus-yellow transition-colors z-50">Work</Link>
          <Link to="/contact" className="hover:text-nexus-yellow transition-colors z-50">Contact Us</Link>
        </div>

        {/* CTA & Mobile Hamburger */}
        <div className="flex items-center gap-4 relative z-50">
          <Link to="/connect" className="hidden sm:inline-block bg-nexus-yellow text-nexus-dark px-6 py-2.5 rounded-full font-semibold shadow-sm hover:shadow-md hover:bg-yellow-400 transition-all duration-300 text-sm lg:text-base whitespace-nowrap z-50">
            Let's Connect
          </Link>

          <button 
            onClick={toggleMenu} 
            className="lg:hidden text-black hover:text-nexus-yellow focus:outline-none transition-colors p-3 bg-white rounded-full shadow-md z-50"
            aria-label="Toggle menu"
          >
            <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full mt-3 bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-300 origin-top lg:hidden z-40">
          <div className="flex flex-col py-4">
            <MobileLink to="/Home">Home</MobileLink>
            <MobileLink to="/about">About Us</MobileLink>

            <MobileDropdown label="Web Design">
              <MobileSubLink to="/web-design/ui-ux">UI/UX Design</MobileSubLink>
              <MobileSubLink to="/web-design/frontend">Frontend Dev</MobileSubLink>
              <MobileSubLink to="/web-design/ecommerce">Ecommerce</MobileSubLink>
            </MobileDropdown>

            <MobileDropdown label="Digital Marketing">
              <MobileSubLink to="/marketing/seo">SEO Optimization</MobileSubLink>
              <MobileSubLink to="/marketing/social">Social Media</MobileSubLink>
              <MobileSubLink to="/marketing/content">Content Strategy</MobileSubLink>
            </MobileDropdown>

            <MobileDropdown label="Branding">
              <MobileSubLink to="/branding/logo">Logo Design</MobileSubLink>
              <MobileSubLink to="/branding/identity">Identity</MobileSubLink>
            </MobileDropdown>

            <MobileLink to="/work">Work</MobileLink>
            <MobileLink to="/contact">Contact Us</MobileLink>

            <div className="px-6 pt-4 pb-2 sm:hidden">
              <Link to="/connect" className="block w-full bg-nexus-yellow text-nexus-dark text-center py-3 rounded-full font-semibold">
                Let's Connect
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// Helper Components
const MobileLink = ({ to, children }) => (
  <Link to={to} className="block px-8 py-3 text-gray-700 hover:bg-gray-50 hover:text-nexus-yellow font-medium border-b border-gray-50 last:border-0 z-50">
    {children}
  </Link>
);

const MobileSubLink = ({ to, children }) => (
  <Link to={Home} className="block px-4 py-2 text-gray-500 hover:text-nexus-yellow text-sm z-50">
    {children}
  </Link>
);

const MobileDropdown = ({ label, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-50 last:border-0 z-50">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full px-8 py-3 flex items-center justify-between text-gray-700 hover:text-nexus-yellow font-medium focus:outline-none">
        {label}
        <i className={`fa-solid fa-chevron-down text-gray-700 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}></i>
      </button>
      <div className={`bg-gray-50 px-8 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 py-2' : 'max-h-0 py-0'}`}>
        {children}
      </div>
    </div>
  );
};

export default Hello;
