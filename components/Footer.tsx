
import React from 'react';
import { Instagram, MapPin, Phone, Mail, Facebook, Twitter, ShieldCheck, Globe2, Heart, Code } from 'lucide-react';
import { INSTAGRAM_LINK, AGENCY_LOCATION, AGENCY_EMAIL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#010409] border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        {/* Brand */}
        <div className="space-y-8">
          <div className="flex flex-col">
            <h2 className="text-3xl font-serif font-black text-white tracking-tighter">KESAV</h2>
            <span className="text-xs font-bold tracking-[0.5em] text-cyan-500 uppercase">WANDERWORLD</span>
          </div>
          <p className="text-slate-400 leading-relaxed font-light">
            Founded by Kesav S, a Python Fullstack Developer, we merge world-class luxury with technical precision to create journeys that redefine travel.
          </p>
          <div className="flex gap-4">
            {[
              { icon: <Instagram size={18} />, link: INSTAGRAM_LINK, color: 'hover:bg-pink-600' },
              { icon: <Facebook size={18} />, link: '#', color: 'hover:bg-blue-600' },
              { icon: <Twitter size={18} />, link: '#', color: 'hover:bg-sky-500' }
            ].map((social, i) => (
              <a 
                key={i}
                href={social.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`w-11 h-11 flex items-center justify-center bg-white/5 rounded-xl transition-all duration-300 text-slate-300 hover:text-white ${social.color} hover:-translate-y-1`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Access */}
        <div className="space-y-8">
          <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
            <Globe2 size={14} className="text-cyan-500" /> Explorations
          </h3>
          <ul className="grid grid-cols-1 gap-4">
            {[
              { name: 'Global Destinations', path: '/destinations' },
              { name: 'Exclusive Packages', path: '/packages' },
              { name: 'Immersive Gallery', path: '/gallery' },
              { name: 'About Kesav S', path: '/about' },
              { name: 'Travel Stories', path: '/blog' }
            ].map((link) => (
              <li key={link.name}>
                <a href={`#${link.path}`} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm font-medium">{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Trust & Policy */}
        <div className="space-y-8">
          <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
            <ShieldCheck size={14} className="text-cyan-500" /> Assurance
          </h3>
          <ul className="space-y-4">
            {['Security Protocols', 'Privacy Policy', 'Travel Insurance', 'Local Partnerships', '24/7 Support'].map((item) => (
              <li key={item} className="text-slate-400 hover:text-white transition-colors text-sm cursor-pointer">{item}</li>
            ))}
          </ul>
        </div>

        {/* Office */}
        <div className="space-y-8">
          <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
            <MapPin size={14} className="text-cyan-500" /> Headquarters
          </h3>
          <ul className="space-y-5 text-sm">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 bg-white/5 rounded-xl flex items-center justify-center text-cyan-500">
                <MapPin size={18} />
              </div>
              <span className="text-slate-400 pt-1">{AGENCY_LOCATION} <br/> Tamil Nadu, India</span>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-10 h-10 shrink-0 bg-white/5 rounded-xl flex items-center justify-center text-cyan-500">
                <Phone size={18} />
              </div>
              <span className="text-slate-400">+91 7845140257</span>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-10 h-10 shrink-0 bg-white/5 rounded-xl flex items-center justify-center text-cyan-500">
                <Mail size={18} />
              </div>
              <span className="text-slate-400 truncate">{AGENCY_EMAIL}</span>
            </li>
            {/* Added Instagram link below email as requested */}
            <li className="flex items-center gap-4 group">
              <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 bg-white/5 rounded-xl flex items-center justify-center text-cyan-500 group-hover:bg-pink-600 group-hover:text-white transition-all">
                  <Instagram size={18} />
                </div>
                <span className="text-slate-400 group-hover:text-pink-400 transition-colors">@kesav_reigns</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-[11px] font-bold uppercase tracking-widest">
        <p>© 2024 KESAV WANDERWORLD. ALL RIGHTS RESERVED.</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            DEVELOPED BY <Code size={12} className="text-cyan-500" /> <span className="text-slate-300">KESAV S</span>
          </div>
          <div className="w-1 h-1 bg-slate-700 rounded-full"></div>
          <div className="flex items-center gap-2">
            DESIGNED WITH <Heart size={12} className="text-red-500 fill-red-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
