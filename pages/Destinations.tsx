
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import { DESTINATIONS } from '../constants';

const Destinations: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Asia', 'Europe', 'Luxury', 'Adventure', 'Local'];

  const filtered = filter === 'All' 
    ? DESTINATIONS 
    : DESTINATIONS.filter(d => d.category === filter);

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white">Choose Your <span className="text-cyan-400 italic">Horizon</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">From Dindigul to the edge of the world. Select your preferred style and let us craft the journey.</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center glass-effect p-4 rounded-[2rem]">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${filter === cat ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search destinations..." 
              className="w-full bg-slate-950 border border-white/10 rounded-full py-3 pl-12 pr-6 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
            >
              <DestinationCard destination={dest} />
            </motion.div>
          ))}
        </div>
        
        {filtered.length === 0 && (
          <div className="text-center py-20 space-y-4">
            <p className="text-slate-500 text-xl font-serif">No destinations found in this category.</p>
            <button onClick={() => setFilter('All')} className="text-cyan-500 font-bold uppercase tracking-widest text-sm">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
