
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Compass, ArrowRight } from 'lucide-react';

const ParallaxHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Mouse tracking for 3D effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const y1 = useTransform(scrollY, [0, 500], [0, -150]);
  const y2 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-6"
      style={{ perspective: 1200 }}
    >
      {/* Background with 3D Video/Image Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" 
          alt="Mountain Background" 
          className="w-full h-full object-cover scale-110 blur-[2px] brightness-[0.4]"
        />
      </motion.div>

      {/* Main Content Card with 3D Tilt */}
      <motion.div
        style={{ rotateX, rotateY, y: y2 }}
        className="relative z-10 max-w-4xl w-full text-center p-12 glass-effect rounded-[3rem] shadow-2xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="perspective-text"
        >
          <div className="inline-flex items-center gap-3 bg-cyan-500/20 text-cyan-400 px-6 py-2 rounded-full mb-8 font-bold tracking-widest text-xs uppercase border border-cyan-500/30">
            <Compass size={16} /> Exploring Since 2004
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight">
            The World in <span className="text-cyan-500 italic">360° Depth</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto font-light">
            Luxury travel redefined. Experience immersive journeys curated by Dindigul's premier travel architect.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-cyan-900/40 transition-all text-lg"
            >
              Start Exploring <ArrowRight size={20} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/5 hover:bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-bold transition-all text-lg"
            >
              View Packages
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Decorative Elements */}
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-1/4 right-[10%] w-32 h-32 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 blur-xl z-0"
      />
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-1/4 left-[10%] w-48 h-48 rounded-full bg-gradient-to-tr from-gold-500/10 to-amber-500/10 blur-2xl z-0"
      />

      <motion.div style={{ opacity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest font-bold">Scroll to discover</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default ParallaxHero;
