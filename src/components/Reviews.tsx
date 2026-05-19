import { motion } from "motion/react";
import { Star } from "lucide-react";
import { REVIEWS } from "../constants";

export const Reviews = () => {
  return (
    <section id="reviews" className="py-24 px-4 md:px-20 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl font-bold text-primary mb-4">Customer Success</h2>
        <p className="text-on-surface-variant">Hear from some of our satisfied Durban clients.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {REVIEWS.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-8 rounded-3xl border-l-[6px] border-primary"
          >
            <div className="flex gap-1 mb-4 text-secondary-container">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="font-body text-on-surface mb-8 leading-relaxed italic">"{review.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center font-bold text-primary text-xs tracking-tighter">
                {review.initials}
              </div>
              <p className="font-display text-sm font-bold tracking-tight">{review.name}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
