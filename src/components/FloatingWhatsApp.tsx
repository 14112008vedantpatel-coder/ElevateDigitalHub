import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/config';
import { EDH_EASE } from './MotionPrimitives';

/**
 * Floating WhatsApp contact action linking directly to the official EDH number (9909833312).
 * Shown on desktop/tablet; mobile uses the compact bottom action bar (keeping sticky height <= 15%).
 */
export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Elevate Digital Hub, I would like to discuss digital solutions for my business.'
  );

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Elevate Digital Hub on WhatsApp"
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.55, ease: EDH_EASE }}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="hidden lg:inline-flex group fixed bottom-20 right-6 z-40 items-center gap-2.5 h-12 px-4 rounded-full bg-[#101827] text-white border border-white/15 shadow-[0_12px_32px_rgba(16,24,39,0.22)] hover:bg-[#1f9d55] hover:border-[#1f9d55] transition-colors duration-200"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-[13px] font-semibold whitespace-nowrap pr-0.5">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
