
import React from 'react';
import { motion } from 'framer-motion';
import { GALLERY_IMAGES } from '../constants';
import { Camera, Maximize2 } from 'lucide-react';

const Gallery: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-cyan-500 text-xs font-black uppercase tracking-[0.3em]"
          >
            <Camera size={14} /> Visual Chronicles
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-serif font-black text-white"
          >
            The World Through <br/> <span className="italic text-cyan-400">Our Perspective</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed"
          >
            A curated collection of moments from across the globe, captured by our travelers and team. Every photo tells a story of adventure.
          </motion.p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative group cursor-zoom-in rounded-[2rem] overflow-hidden break-inside-avoid"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <div className="space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-serif font-bold text-white">{img.title}</h3>
                  <p className="text-cyan-400 text-xs font-black uppercase tracking-[0.2em]">Kesav WanderWorld Original</p>
                </div>
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform delay-100">
                  <Maximize2 size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-16 glass-effect rounded-[3rem] text-center space-y-8"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">Share Your Story With Us</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Used our services? Send us your best travel photos and get featured on our global gallery!</p>
          <button className="px-10 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-cyan-900/40">
            Upload My Photos
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Gallery;
