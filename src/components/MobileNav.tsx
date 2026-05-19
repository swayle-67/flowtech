import { motion } from "motion/react";
import { PhoneCall, MessageCircle } from "lucide-react";
import { PHONE_NUMBER, WHATSAPP_LINK } from "../constants";

export const MobileNav = () => {
  return (
    <nav className="fixed bottom-0 w-full z-50 md:hidden rounded-t-2xl bg-surface/90 backdrop-blur-lg border-t border-white/10 shadow-[0_-8px_32px_rgba(0,163,255,0.15)] pb-safe">
      <div className="flex justify-around items-center h-20 px-4">
        <motion.a
          whileTap={{ scale: 0.95 }}
          href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
          className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-6 py-2 transition-all shadow-lg"
        >
          <PhoneCall size={20} />
          <span className="font-display text-[10px] font-bold mt-1">Emergency Call</span>
        </motion.a>
        
        <motion.a
          whileTap={{ scale: 0.95 }}
          href={WHATSAPP_LINK}
          className="flex flex-col items-center justify-center text-on-surface px-6 py-2"
        >
          <MessageCircle size={20} className="text-primary" />
          <span className="font-display text-[10px] font-bold mt-1">WhatsApp</span>
        </motion.a>
      </div>
    </nav>
  );
};
