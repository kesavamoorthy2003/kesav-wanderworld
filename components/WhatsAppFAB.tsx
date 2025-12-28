
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHATSAPP_LINK } from '../constants';

const WhatsAppFAB: React.FC = () => {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[60] bg-green-500 p-4 rounded-full shadow-[0_0_30px_rgba(34,197,94,0.5)] flex items-center justify-center group"
    >
      <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20"></div>
      <MessageCircle className="text-white" size={32} />
      <span className="absolute right-full mr-4 bg-white text-green-700 px-4 py-2 rounded-lg font-bold text-sm shadow-xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none">
        Book on WhatsApp
      </span>
    </motion.a>
  );
};

export default WhatsAppFAB;
