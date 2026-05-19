import { motion } from "motion/react";
import { Phone, MessageCircle, Star, Radio } from "lucide-react";
import { HERO_IMAGE, PHONE_NUMBER, WHATSAPP_LINK } from "../constants";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent z-10"></div>
        <img
          src={HERO_IMAGE}
          alt="Plumbing Service"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 px-4 md:px-20 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-3 mb-6"
          >
            <span className="bg-secondary-container/20 text-secondary-container border border-secondary-container/30 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <Radio size={14} className="pulse-gold fill-secondary-container" />
              24/7 Available
            </span>
            <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <Star size={14} className="fill-primary" />
              5-Star Rated
            </span>
            <span className="bg-tertiary-container/10 text-tertiary px-3 py-1 rounded-full text-xs font-bold">
              Fast Leak Detection
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl text-on-surface mb-6 leading-tight font-extrabold tracking-tight"
          >
            Reliable Plumbing Solutions — <span className="text-primary">Anytime, Anywhere</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg text-on-surface-variant mb-10 max-w-lg"
          >
            24/7 emergency plumbing services with fast response times, professional workmanship, and affordable rates across Durban.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
              className="glow-button bg-primary-container text-white font-display text-sm font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:brightness-110 transition-all"
            >
              <Phone size={18} />
              Call Now
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={WHATSAPP_LINK}
              className="bg-surface-container border border-outline-variant text-on-surface font-display text-sm font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-surface-variant transition-all"
            >
              <MessageCircle size={18} />
              WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
