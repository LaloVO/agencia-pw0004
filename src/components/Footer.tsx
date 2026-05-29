import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const Footer = () => {
  const { user } = useSiteUser();
  const phone = user?.telefono_usuario || '8445404030';
  const whatsappUrl = `https://wa.me/52${phone.replace(/[^0-9]/g, '')}`;

  return (
    <footer className="bg-[#291826] text-white pt-24 pb-12 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A880]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#3E273A]/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[90rem] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & USP */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col items-start">
              <span className="font-serif text-2xl md:text-3xl tracking-tight leading-none text-white font-medium">
                Bere González
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#C5A880] uppercase mt-0.5">
                REAL ESTATE
              </span>
            </Link>
            <p className="font-sans text-xs text-white/60 leading-relaxed max-w-xs italic">
              "Tu inversión, mi compromiso."
            </p>
            <p className="font-sans text-xs text-white/50 leading-relaxed max-w-xs">
              Compra, venta o renta de propiedades residenciales y comerciales en Saltillo con asesoría personalizada de confianza y experiencia.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-widest text-[#C5A880] font-sans font-semibold">Navegación</h4>
            <ul className="space-y-3 text-xs text-white/70 font-sans">
              <li>
                <Link to="/" className="hover:text-[#C5A880] transition-colors">Inicio</Link>
              </li>
              <li>
                <a href="#filosofia" className="hover:text-[#C5A880] transition-colors">Filosofía de Trabajo</a>
              </li>
              <li>
                <Link to="/mapa" className="hover:text-[#C5A880] transition-colors">Propiedades</Link>
              </li>
              <li>
                <Link to="/solicita-inmueble" className="hover:text-[#C5A880] transition-colors">Búsqueda Inteligente</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-widest text-[#C5A880] font-sans font-semibold">Contacto</h4>
            <ul className="space-y-4 text-xs text-white/70 font-sans">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#C5A880]" />
                <span>Saltillo, Coahuila, México</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C5A880]" />
                <a href={`tel:${phone}`} className="hover:text-white transition-colors">
                  844 540 4030
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C5A880]" />
                <a href="mailto:gg_bere1@icloud.com" className="hover:text-white transition-colors">
                  gg_bere1@icloud.com
                </a>
              </li>
            </ul>
          </div>

          {/* Socials & Call to Action */}
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-widest text-[#C5A880] font-sans font-semibold">Redes Sociales</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/bgrealestate1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/10 hover:border-[#C5A880] hover:text-[#C5A880] flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61582573082903"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/10 hover:border-[#C5A880] hover:text-[#C5A880] flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest font-sans font-semibold bg-[#C5A880] hover:bg-[#C5A880]/80 text-white rounded-full px-6 py-3 w-full shadow-lg transition-all duration-300"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 text-[10px] text-white/40 uppercase tracking-widest flex flex-col sm:flex-row justify-between items-center gap-4 font-sans">
          <span>© 2026 Bere González Real Estate — Todos los derechos reservados.</span>
          <span>Desarrollado con Elegancia & Conexión CBF</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
