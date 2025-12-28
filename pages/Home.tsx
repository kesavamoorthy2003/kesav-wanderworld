
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Shield, Calendar, Award, ChevronRight, Play, Compass, Map, Camera, Heart } from 'lucide-react';
import ParallaxHero from '../components/ParallaxHero';
import DestinationCard from '../components/DestinationCard';
import { DESTINATIONS, REVIEWS } from '../constants';

const Home: React.FC = () => {
  const featured = DESTINATIONS.slice(0, 4);

  return (
    <div className="space-y-40 pb-20 overflow-hidden">
      <ParallaxHero />

      {/* Featured Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <span className="text-cyan-500 font-bold tracking-[0.4em] uppercase text-[10px]">Your Next Chapter</span>
            <h2 className="text-5xl md:text-7xl font-serif font-black text-white leading-tight">Featured <span className="italic text-cyan-400">Discoveries</span></h2>
          </div>
          <motion.button 
            whileHover={{ x: 5 }}
            className="text-slate-400 hover:text-white font-black uppercase tracking-[0.2em] text-xs flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full border border-white/10"
          >
            Explore Universe <ChevronRight size={16} className="text-cyan-500" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {featured.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
            >
              <DestinationCard destination={dest} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Travel Styles Section - New */}
      <section className="bg-slate-900/30 py-40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div className="space-y-4">
                <span className="text-cyan-500 font-bold tracking-[0.4em] uppercase text-[10px]">Choose Your Vibe</span>
                <h2 className="text-5xl md:text-6xl font-serif font-black text-white leading-tight">Travel Tailored To <span className="text-cyan-400 italic">You</span></h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: <Compass />, title: 'Adventure', desc: 'Off-road expeditions and rugged trails.' },
                  { icon: <Heart />, title: 'Romance', desc: 'Private retreats and sunset dinners.' },
                  { icon: <Camera />, title: 'Cultural', desc: 'Local festivals and ancient histories.' },
                  { icon: <Map />, title: 'Expedition', desc: 'Deep-sea and high-altitude exploration.' }
                ].map((style, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -10 }}
                    className="p-8 glass-effect rounded-[2.5rem] space-y-4 border border-white/5 hover:border-cyan-500/30 transition-all"
                  >
                    <div className="w-14 h-14 bg-cyan-600/20 text-cyan-400 rounded-2xl flex items-center justify-center">
                      {React.cloneElement(style.icon as React.ReactElement, { size: 28 })}
                    </div>
                    <h4 className="text-xl font-bold text-white">{style.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{style.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-600/30 to-blue-600/30 blur-[100px] animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover rounded-[4rem] shadow-2xl relative z-10"
                alt="Travel style" 
              />
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[3rem] shadow-2xl z-20 hidden md:block">
                <p className="text-slate-950 font-black text-5xl leading-none">15%</p>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">Group Discount</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Content / 3D Display Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover" 
            alt="Nature video placeholder" 
          />
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[3px]"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl text-center px-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="mb-12 inline-flex items-center justify-center w-28 h-28 rounded-full bg-white text-slate-950 cursor-pointer hover:scale-110 transition-all shadow-[0_0_60px_rgba(255,255,255,0.3)]"
          >
            <Play size={40} className="ml-1 fill-slate-950" />
          </motion.div>
          <h2 className="text-6xl md:text-9xl font-serif font-black text-white mb-10 leading-[0.9]">Experience <br/> <span className="text-cyan-400 italic">Immersion</span></h2>
          <p className="text-slate-300 text-xl md:text-2xl font-light leading-relaxed max-w-3xl mx-auto">
            Our award-winning travel planners use 3D visualization to help you walk through your destination before you even pack your bags. We don't just plan trips; we architect memories.
          </p>
          <div className="mt-16 flex flex-wrap justify-center gap-12 text-white/50">
             <span className="font-black uppercase tracking-[0.5em] text-xs">Innovation</span>
             <span className="font-black uppercase tracking-[0.5em] text-xs">Exclusivity</span>
             <span className="font-black uppercase tracking-[0.5em] text-xs">Adventure</span>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
             <span className="text-cyan-500 font-bold tracking-[0.4em] uppercase text-[10px]">Verified Echoes</span>
             <h2 className="text-5xl md:text-7xl font-serif font-black text-white mt-4 italic">Global Voices</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-effect p-12 rounded-[3rem] space-y-8 relative overflow-hidden group hover:border-cyan-500/40 transition-all shadow-xl"
              >
                <div className="flex gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`${i < review.rating ? 'text-cyan-500 fill-cyan-500' : 'text-slate-700'}`} size={16} />
                  ))}
                </div>
                <p className="text-slate-300 text-xl leading-relaxed italic relative z-10 font-light">"{review.comment}"</p>
                <div className="flex items-center gap-5 pt-4">
                  <img src={review.avatar} alt={review.user} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-cyan-500/20" />
                  <div>
                    <h4 className="text-white font-black text-lg">{review.user}</h4>
                    <p className="text-cyan-500 text-[10px] font-black uppercase tracking-[0.3em]">Ambassador</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const Star: React.FC<{ className?: string, size?: number }> = ({ className, size }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);

export default Home;
