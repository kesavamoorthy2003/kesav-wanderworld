
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, MessageCircle, Send, Clock, Globe } from 'lucide-react';
import { WHATSAPP_LINK, INSTAGRAM_LINK, AGENCY_LOCATION, AGENCY_EMAIL } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-cyan-500 text-xs font-black uppercase tracking-[0.3em]"
          >
            <Globe size={14} /> Global Reach
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-serif font-black text-white"
          >
            Start Your <span className="text-cyan-400 italic">Expedition</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg font-light leading-relaxed"
          >
            Whether it's a weekend at Kodaikanal or a month in Patagonia, we are here to handle the logistics so you can handle the memories.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-16"
          >
            <div className="space-y-10">
               <h2 className="text-4xl font-serif font-bold text-white">Office Headquarters</h2>
               <div className="space-y-10">
                  <div className="flex gap-8 items-start group">
                    <div className="w-16 h-16 shrink-0 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-cyan-500 group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-xl">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h4 className="text-white font-black mb-2 uppercase tracking-[0.2em] text-[10px]">Primary Studio</h4>
                      <p className="text-slate-400 text-lg leading-relaxed">{AGENCY_LOCATION}, Tamil Nadu, India</p>
                    </div>
                  </div>

                  <div className="flex gap-8 items-start group">
                    <div className="w-16 h-16 shrink-0 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-cyan-500 group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-xl">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h4 className="text-white font-black mb-2 uppercase tracking-[0.2em] text-[10px]">Voice & Instant</h4>
                      <p className="text-slate-400 text-lg">+91 7845140257</p>
                    </div>
                  </div>

                  <div className="flex gap-8 items-start group">
                    <div className="w-16 h-16 shrink-0 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-cyan-500 group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-xl">
                      <Mail size={28} />
                    </div>
                    <div>
                      <h4 className="text-white font-black mb-2 uppercase tracking-[0.2em] text-[10px]">Email Correspondence</h4>
                      <p className="text-slate-400 text-lg break-all">{AGENCY_EMAIL}</p>
                    </div>
                  </div>

                  {/* Added Instagram Section */}
                  <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="flex gap-8 items-start group no-underline">
                    <div className="w-16 h-16 shrink-0 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-cyan-500 group-hover:bg-pink-600 group-hover:text-white transition-all shadow-xl">
                      <Instagram size={28} />
                    </div>
                    <div>
                      <h4 className="text-white font-black mb-2 uppercase tracking-[0.2em] text-[10px]">Social Dimension</h4>
                      <p className="text-slate-400 text-lg group-hover:text-pink-400 transition-colors">@kesav_reigns</p>
                    </div>
                  </a>
               </div>
            </div>

            <div className="p-10 glass-effect rounded-[2.5rem] border border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold text-white flex items-center gap-3">
                <Clock size={20} className="text-cyan-500" /> Availability
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-1">Weekdays</p>
                  <p className="text-slate-300">09:00 AM - 08:00 PM</p>
                </div>
                <div>
                  <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-1">Weekends</p>
                  <p className="text-slate-300">10:00 AM - 04:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect p-12 md:p-16 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/10 blur-[100px]"></div>
            <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-black text-slate-500 tracking-[0.3em] ml-4">Identity</label>
                  <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-[1.5rem] py-5 px-8 text-white focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 transition-all" placeholder="Enter Full Name" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-black text-slate-500 tracking-[0.3em] ml-4">Channel</label>
                  <input type="email" className="w-full bg-slate-900 border border-white/10 rounded-[1.5rem] py-5 px-8 text-white focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 transition-all" placeholder="Email Address" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-black text-slate-500 tracking-[0.3em] ml-4">Purpose</label>
                <select className="w-full bg-slate-900 border border-white/10 rounded-[1.5rem] py-5 px-8 text-white focus:outline-none focus:border-cyan-500 transition-all appearance-none cursor-pointer">
                  <option>Maldives Honeymoon</option>
                  <option>European Cultural Tour</option>
                  <option>Local Dindigul Getaway</option>
                  <option>Adventure Expedition</option>
                  <option>Corporate Travel</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-black text-slate-500 tracking-[0.3em] ml-4">Narrative</label>
                <textarea rows={5} className="w-full bg-slate-900 border border-white/10 rounded-[1.5rem] py-5 px-8 text-white focus:outline-none focus:border-cyan-500 transition-all" placeholder="Share your travel aspirations..."></textarea>
              </div>
              <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:scale-[1.02] active:scale-[0.98] text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 shadow-2xl transition-all">
                Transmit Inquiry <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
