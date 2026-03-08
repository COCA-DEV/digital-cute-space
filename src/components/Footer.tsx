import { Heart } from "lucide-react";
import mascot from "@/assets/dcs-mascot.png";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={mascot} alt="DCS" className="w-8 h-8" />
              <span className="font-display font-bold gradient-text">DCS</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Digital Cute Space — Tu comunidad kawaii favorita. ♡
            </p>
          </div>

          {[
            { title: "Explorar", links: ["Comunidad", "Galería", "Tienda", "Blog"] },
            { title: "Soporte", links: ["FAQ", "Contacto", "Reportar", "Guías"] },
            { title: "Legal", links: ["Privacidad", "Términos", "Cookies"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm mb-4 text-foreground">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Digital Cute Space. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Hecho con <Heart className="w-3 h-3 text-primary" /> por DCS Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
