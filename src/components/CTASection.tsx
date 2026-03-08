import { Sparkles } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="glass-card rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden">
          {/* Glow effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">
              ✦ Sé parte de DCS ✦
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Tu espacio <span className="gradient-text">te espera</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Únete a miles de personas que ya encontraron su comunidad.
              Regístrate gratis y comienza a explorar. ♡
            </p>
            <button className="px-10 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-all glow-pink inline-flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Crear Cuenta Gratis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
