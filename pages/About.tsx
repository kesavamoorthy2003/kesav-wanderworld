import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Terminal,
  Briefcase,
  Database,
  Cpu
} from 'lucide-react';
import { AGENCY_EMAIL } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-[#020617]">
      <div className="max-w-7xl mx-auto space-y-40">

        {/* Intro Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-600/10 rounded-full border border-cyan-500/20 text-cyan-400 text-xs font-black uppercase tracking-[0.4em]">
              <Cpu size={14} /> Founder & Architect
            </div>

            <h1 className="text-6xl md:text-8xl font-serif font-black text-white leading-[0.9]">
              Kesav <span className="text-cyan-400 italic font-normal">S.</span>
            </h1>

            <div className="space-y-6">
              <p className="text-slate-400 text-xl leading-relaxed font-light">
                Hello! I am <span className="text-white font-bold">Kesav S</span>, a dedicated{' '}
                <span className="text-cyan-400 font-bold underline decoration-cyan-500/30 underline-offset-8">
                  Python Fullstack Developer
                </span>{' '}
                and Software Engineer from Dindigul.
              </p>

              <p className="text-slate-500 text-lg leading-relaxed font-light">
                As a tech professional and active freelancer, I founded Kesav WanderWorld
                to bring a new level of precision to travel. I treat every trip like a
                high-performance software project—built for reliability and luxury.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {[
                { icon: <Code />, label: 'Python Expert' },
                { icon: <Database />, label: 'Fullstack Dev' },
                { icon: <Briefcase />, label: 'Freelance Architect' }
              ].map((item, i) => (
                <span
                  key={i}
                  className="px-5 py-3 bg-white/5 rounded-2xl border border-white/10 text-slate-300 text-xs font-bold flex items-center gap-3 hover:bg-white/10 transition-colors"
                >
                  <span className="text-cyan-500">{item.icon}</span>
                  {item.label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative group"
          >
            <div className="relative z-10 aspect-[4/5] rounded-[4rem] overflow-hidden border border-white/10 shadow-[0_20px_60px_-15px_rgba(6,182,212,0.3)] group-hover:scale-[1.02] transition-transform duration-500">

              {/* ✅ OPTION 2 IMAGE */}
              <img
                src="/kesav-profile.jpg.jpeg"
                alt="Kesav S - Founder"
                className="w-full h-full object-cover object-top transition-all duration-700 brightness-[0.95] group-hover:brightness-100"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200';
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60"></div>
              <div className="absolute inset-0 pointer-events-none border-4 border-cyan-500/10 rounded-[4rem] group-hover:border-cyan-500/30 transition-all duration-500"></div>
            </div>

            {/* Glow */}
            <div className="absolute -inset-10 bg-cyan-500/10 blur-[100px] -z-10 rounded-full animate-pulse"></div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 w-28 h-28 glass-effect rounded-3xl flex flex-col items-center justify-center border border-white/20 shadow-2xl"
            >
              <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center text-white mb-2">
                <Terminal size={20} />
              </div>
              <span className="text-[10px] font-black text-white tracking-widest">
                FOUNDER
              </span>
            </motion.div>
          </motion.div>
        </section>

        {/* CTA */}
        <section className="text-center py-20 bg-white/5 rounded-[4rem] border border-white/10 p-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">
            Logic Driven <span className="italic text-cyan-400">Luxury</span>
          </h2>

          <p className="text-slate-400 max-w-xl mx-auto text-lg font-light mt-6">
            My engineering background ensures your trip is optimized for the best possible experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-10">
            <a
              href="#/contact"
              className="px-12 py-5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-cyan-900/40"
            >
              Start Planning
            </a>

            <a
              href={`mailto:${AGENCY_EMAIL}`}
              className="px-12 py-5 glass-effect text-white rounded-2xl font-black uppercase tracking-widest border border-white/10 hover:bg-white/10"
            >
              Technical Hire
            </a>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;
