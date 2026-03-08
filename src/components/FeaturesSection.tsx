import { Palette, Users, ShoppingBag, BookOpen, Camera, MessageCircle } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Comunidad Inclusiva",
    description: "Un espacio seguro y acogedor para expresarte libremente sin juicios.",
  },
  {
    icon: Palette,
    title: "Aesthetic Gallery",
    description: "Comparte tus outfits, arte y cosplay favoritos con la comunidad.",
  },
  {
    icon: ShoppingBag,
    title: "Cute Shop",
    description: "Encuentra accesorios, ropa y merch kawaii seleccionado para ti.",
  },
  {
    icon: BookOpen,
    title: "Blog & Guías",
    description: "Tutoriales de moda, maquillaje, skincare y cultura anime.",
  },
  {
    icon: Camera,
    title: "Eventos & Streams",
    description: "Participa en watch parties, concursos de cosplay y más.",
  },
  {
    icon: MessageCircle,
    title: "Chat en Vivo",
    description: "Conecta en tiempo real con personas que comparten tus intereses.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 lg:py-32 relative" id="comunidad">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-3">
            ✦ Características ✦
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Todo lo que <span className="gradient-text">necesitas</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Un ecosistema completo diseñado para la comunidad más cute del internet.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="glass-card rounded-2xl p-6 lg:p-8 hover:border-primary/30 transition-all duration-500 group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
