import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import mascot from "@/assets/dcs-mascot.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = ["Inicio", "Comunidad", "Galería", "Tienda", "Blog"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={mascot} alt="DCS" className="w-8 h-8 lg:w-10 lg:h-10" />
            <span className="font-display font-bold text-lg lg:text-xl gradient-text">
              Digital Cute Space
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity glow-pink flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Únete
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-4">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            ))}
            <button className="w-full px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" />
              Únete
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
