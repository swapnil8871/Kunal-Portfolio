import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show floating WhatsApp once user scrolls past Hero so it never overlaps Hero controls
      const nearFooter =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 180;
      setVisible(window.scrollY > 360 && !nearFooter);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="floating-whatsapp"
          href={STUDIO_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Chat on WhatsApp Business"
          data-cursor="CHAT"
          className="group fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-obsidian/92 text-white shadow-[0_14px_38px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-colors duration-300 hover:bg-gold hover:text-obsidian"
        >
          <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75 group-hover:bg-obsidian" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-gold border border-obsidian" />
          </span>
          <MessageCircle className="h-5 w-5 text-gold group-hover:text-obsidian" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
