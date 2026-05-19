import { motion } from "motion/react";
import { Search, AlertCircle, Thermometer, Droplets, Wrench } from "lucide-react";
import { SERVICES } from "../constants";

const IconMap: { [key: string]: any } = {
  Search,
  AlertCircle,
  Thermometer,
  Droplets,
  Wrench,
};

export const Services = () => {
  return (
    <section id="services" className="py-24 px-4 md:px-20 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl font-bold text-primary mb-4">Professional Services</h2>
        <p className="text-on-surface-variant max-w-xl mx-auto">Precision plumbing tailored to your home or business needs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => {
          const Icon = IconMap[service.icon];
          const isFeatured = service.type === "featured";
          
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-8 rounded-3xl group hover:-translate-y-1 transition-all duration-300 ${
                isFeatured ? "md:row-span-2 flex flex-col justify-between border-secondary/20" : "water-drop-border"
              }`}
            >
              <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                  isFeatured ? "bg-secondary-container/10 text-secondary-container" : "bg-primary/10 text-primary"
                }`}>
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-xl font-bold text-on-surface mb-3">{service.title}</h3>
                <p className="text-on-surface-variant mb-6">{service.description}</p>
              </div>

              {isFeatured && (
                <div className="p-4 bg-secondary-container/5 rounded-xl border border-secondary-container/10">
                  <p className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">Response Time</p>
                  <p className="font-display text-xl font-bold text-on-surface">{service.responseTime}</p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
