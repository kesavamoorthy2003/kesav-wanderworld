
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { Destination } from '../types';

interface Props {
  destination: Destination;
}

const DestinationCard: React.FC<Props> = ({ destination }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, perspective: 1000 }}
      className="relative group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 border border-white/5 shadow-2xl transition-all duration-500 group-hover:shadow-cyan-500/10 group-hover:border-cyan-500/20">
        {/* Image */}
        <div className="aspect-[4/5] overflow-hidden relative">
          <img 
            src={destination.image} 
            alt={destination.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
          
          {/* Tags */}
          <div className="absolute top-6 left-6 flex flex-wrap gap-2">
            {destination.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-tighter rounded-full border border-white/10">
                {tag}
              </span>
            ))}
          </div>

          {/* Rating */}
          <div className="absolute top-6 right-6 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full flex items-center gap-1 border border-white/5">
            <Star className="text-yellow-500 fill-yellow-500" size={12} />
            <span className="text-white text-xs font-bold">{destination.rating}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-cyan-400 text-xs font-bold tracking-widest uppercase flex items-center gap-1">
                <MapPin size={10} /> {destination.location}
              </p>
              <h3 className="text-2xl font-serif font-bold text-white mt-1">{destination.name}</h3>
            </div>
            <p className="text-white font-bold text-xl">{destination.price}</p>
          </div>
          <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed font-light">
            {destination.description}
          </p>
          
          <div className="pt-4 flex items-center justify-between">
            <button className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-widest hover:text-cyan-400 transition-colors">
              Discover More <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DestinationCard;
