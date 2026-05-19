import { motion } from "motion/react";
import { Droplet, Menu } from "lucide-react";
import { NAV_LINKS, PHONE_NUMBER } from "../constants";

export const Navbar = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-md">
      <nav className="flex justify-between items-center h-20 px-4 md:px-20 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display text-2xl font-bold text-primary flex items-center gap-2"
        >
          <Droplet className="text-primary fill-primary" />
          Flow Tech
        </motion.div>
        
        <div className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-sm font-bold text-on-surface hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
            className="bg-secondary-container text-on-secondary-container font-display text-sm font-bold px-6 py-2.5 rounded-full shadow-lg"
          >
            Call Now
          </motion.a>
        </div>

        <button className="md:hidden text-primary">
          <Menu />
        </button>
      </nav>
    </header>
  );
};
