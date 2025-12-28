
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Tag } from 'lucide-react';
import { PACKAGES, WHATSAPP_LINK } from '../constants';

const Packages: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white">Signature <span className="text-cyan-400 italic">Packages</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">All-inclusive experiences designed for the modern explorer. No hidden costs, just pure adventure.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-effect rounded-[3rem] overflow-hidden group border border-white/5 hover:border-cyan-500/20 transition-all"
            >
              <div className="h-64 overflow-hidden relative">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                <div className="absolute bottom-6 left-8">
                  <div className="bg-cyan-600 text-white px-4 py-1 rounded-lg text-xs font-bold uppercase tracking-widest mb-2 inline-block">Popular Choice</div>
                  <h3 className="text-3xl font-serif font-bold text-white">{pkg.title}</h3>
                </div>
              </div>
              
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Clock size={16} className="text-cyan-500" /> {pkg.duration}
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Tag size={16} className="text-cyan-500" /> From <span className="text-white font-bold text-lg">{pkg.price}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-white font-bold uppercase tracking-tighter text-xs border-b border-white/10 pb-2">Includes:</p>
                  {pkg.features.map(feat => (
                    <div key={feat} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 size={18} className="text-cyan-500 shrink-0" />
                      <span className="text-sm">{feat}</span>
                    </div>
                  ))}
                </div>

                <a 
                  href={WHATSAPP_LINK} 
                  className="block w-full text-center bg-white text-slate-950 py-4 rounded-2xl font-bold hover:bg-cyan-500 hover:text-white transition-all shadow-xl"
                >
                  Request Itinerary
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;
