import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { PHONE_NUMBER } from "../constants";

export const EmergencyCTA = () => {
  return (
    <section className="px-4 md:px-20 mb-24 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-surface-container-highest rounded-3xl p-10 md:p-16 relative overflow-hidden text-center"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 blur-[100px] rounded-full"></div>
        
        <div className="relative z-10">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4 tracking-tight">
            Need Emergency Plumbing Assistance?
          </h2>
          <p className="text-on-surface-variant text-lg mb-10">Available 24 Hours a Day, 7 Days a Week</p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-3 bg-secondary-container text-on-secondary-container font-display text-xl md:text-2xl font-extrabold px-10 py-5 rounded-full shadow-2xl transition-transform duration-300"
          >
            <Phone size={28} />
            {PHONE_NUMBER}
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};
