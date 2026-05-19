import { motion } from "motion/react";
import { Phone, Clock, MapPin, Send } from "lucide-react";
import { PHONE_NUMBER, MAP_EMBED_URL } from "../constants";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-surface-container-lowest">
      <div className="px-4 md:px-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="font-display text-3xl font-bold text-primary mb-12 tracking-tight">Get In Touch</h2>
          
          <div className="space-y-8 mb-12">
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-inner">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-on-surface">Phone</p>
                <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="text-lg text-on-surface-variant hover:text-primary transition-colors">
                  {PHONE_NUMBER}
                </a>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-inner">
                <Clock size={20} />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-on-surface">Business Hours</p>
                <p className="text-lg text-on-surface-variant">Open 24 Hours / 7 Days</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl h-80 overflow-hidden relative">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Flow Tech Plumbing Service Area"
              className="w-full h-full"
            />
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10 rounded-3xl border border-white/5 shadow-2xl"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-2 tracking-[0.1em]">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-surface border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all px-4 py-3 text-on-surface rounded-t-lg font-body"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-2 tracking-[0.1em]">Phone Number</label>
              <input
                type="tel"
                placeholder="079 000 0000"
                className="w-full bg-surface border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all px-4 py-3 text-on-surface rounded-t-lg font-body"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-2 tracking-[0.1em]">Message</label>
              <textarea
                placeholder="How can we help?"
                rows={4}
                className="w-full bg-surface border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all px-4 py-3 text-on-surface rounded-t-lg font-body resize-none"
              ></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-primary-container text-white font-display text-sm font-bold py-4 rounded-full hover:brightness-110 transition-all glow-button flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
