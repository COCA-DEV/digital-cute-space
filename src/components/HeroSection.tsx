import { Sparkles, Heart, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import mascot from "@/assets/dcs-mascot.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      {/* Floating decorations */}
      <div className="absolute top-1/4 left-[10%] animate-float">
        <Star className="w-6 h-6 text-primary opacity-40" />
      </div>
      <div className="absolute top-1/3 right-[15%] animate-float" style={{ animationDelay: "2s" }}>
        <Heart className="w-5 h-5 text-accent opacity-30" />
      </div>
      <div className="absolute bottom-1/3 left-[20%] animate-float" style={{ animationDelay: "4s" }}>
        <Sparkles className="w-4 h-4 text-glow-lavender opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="animate-fade-in-up">
          <img
            src={mascot}
            alt="DCS Mascot"
            className="w-24 h-24 lg:w-32 lg:h-32 mx-auto mb-8 animate-float"
          />
        </div>

        <div className="animate-fade-in-up-delay-1">
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">
            ✦ Bienvenidx a tu espacio digital ✦
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
            <span className="gradient-text">Digital Cute</span>
            <br />
            <span className="text-foreground">Space</span>
          </h1>
        </div>

        <div className="animate-fade-in-up-delay-2">
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            La comunidad más kawaii para femboys y amantes del anime.
            Expresión, creatividad y mucho aesthetic en un solo lugar. ♡
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all glow-pink flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Explorar Ahora
            </button>
            <button className="px-8 py-3.5 rounded-full glass-card text-foreground font-semibold hover:bg-secondary transition-all flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Conocer Más
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
