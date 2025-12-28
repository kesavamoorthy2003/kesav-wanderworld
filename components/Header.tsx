
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Packages', path: '/packages' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
        ? 'py-3 px-6' 
        : 'py-6 px-10'
      }`}
    >
      <div 
        className={`max-w-7xl mx-auto flex justify-between items-center transition-all duration-500 rounded-3xl ${
          scrolled 
          ? 'glass-effect px-8 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-white/20' 
          : 'bg-transparent px-0'
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Link to="/" className="flex items-center gap-3 group" style={{ transform: 'translateZ(20px)' }}>
          <motion.div 
            whileHover={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-cyan-400 to-blue-600 p-2.5 rounded-xl shadow-[0_10px_20px_rgba(6,182,212,0.3)]"
          >
            <Compass className="text-white" size={26} />
          </motion.div>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-serif font-black tracking-tighter text-white">KESAV</span>
            <span className="text-[10px] font-bold tracking-[0.4em] text-cyan-400 uppercase -mt-1">WanderWorld</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative px-4 py-2 text-xs uppercase tracking-widest font-bold transition-all group overflow-hidden ${
                location.pathname === link.path ? 'text-cyan-400' : 'text-slate-300 hover:text-white'
              }`}
            >
              <span className="relative z-10">{link.name}</span>
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute inset-0 bg-white/5 rounded-lg border border-white/10"
                />
              )}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-cyan-500 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <div className="w-px h-6 bg-white/10 mx-4" />
          <Link 
            to="/contact" 
            className="group relative px-6 py-2.5 bg-white text-slate-950 rounded-xl font-bold text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl hover:shadow-cyan-500/20"
          >
            <span className="relative z-10">Get Access</span>
            <div className="absolute inset-0 bg-cyan-500 rounded-xl opacity-0 group-hover:opacity-10 blur-xl transition-all" />
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 rounded-xl glass-effect text-white border-white/10" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="md:hidden absolute top-24 left-6 right-6 glass-effect rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl z-40"
          >
            <div className="p-8 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-bold p-4 rounded-2xl transition-all ${
                    location.pathname === link.path 
                    ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/20' 
                    : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-center text-white py-4 rounded-2xl font-black text-lg shadow-xl"
              >
                Book Your Trip
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
