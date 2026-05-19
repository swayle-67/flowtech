import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { ABOUT_IMAGE } from "../constants";

export const About = () => {
  return (
    <section id="about" className="bg-surface-container-low py-24">
      <div className="px-4 md:px-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden glass-card p-2">
            <div className="w-full h-full rounded-2xl bg-surface-container flex items-center justify-center overflow-hidden">
              <img
                src={ABOUT_IMAGE}
                alt="Expert Plumber"
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 bg-primary-container text-white p-6 rounded-2xl shadow-xl hidden md:block">
            <p className="text-3xl font-extrabold">10+</p>
            <p className="text-[10px] font-bold uppercase tracking-wider">Years Excellence</p>
          </div>
        </motion.div>

        <div>
          <span className="text-secondary font-display text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">Our Story</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 tracking-tight">
            Expertise You Can <span className="text-primary">Trust</span>
          </h2>
          <p className="font-body text-lg text-on-surface-variant mb-8 leading-relaxed">
            Flow Tech Plumbing is known for fast response times, professional workmanship, and reliable service across Durban. From emergency leaks to complex plumbing issues, our team takes pride in finding solutions quickly and efficiently.
          </p>
          
          <div className="space-y-4">
            {[
              "Fully Certified & Insured Professionals",
              "State-of-the-art Leak Detection Tools",
              "Available 24/7/365",
            ].map((text) => (
              <div key={text} className="flex items-center gap-4">
                <CheckCircle2 size={20} className="text-primary fill-primary/10" />
                <p className="font-display text-sm font-bold">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
