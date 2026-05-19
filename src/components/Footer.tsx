import { Droplet } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest py-12 border-t border-outline-variant">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 px-4 md:px-20 max-w-7xl mx-auto">
        <div className="font-display text-sm font-bold text-on-surface flex items-center gap-2">
          <Droplet size={18} className="text-primary fill-primary" />
          Flow Tech Plumbing
        </div>
        
        <p className="text-[10px] text-on-surface-variant font-medium">
          © 2024 Flow Tech Plumbing Durban. All rights reserved.
        </p>
        
        <div className="flex gap-6">
          {["Privacy Policy", "Terms of Service", "FAQ"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-[10px] text-on-surface-variant hover:text-on-surface transition-opacity hover:underline"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
