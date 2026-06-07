import { useEffect, useRef, useState } from 'react';
import { useSiteUser } from '@/hooks/useSiteUser';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

const ScriptStoneBio = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useSiteUser();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const phone = user?.telefono_usuario || '5210000000000';
  const profileImage = user?.imagen_perfil_usuario || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Por favor completa los campos requeridos');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success('¡Mensaje enviado con éxito! Asesor Demo se pondrá en contacto contigo a la brevedad.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 bg-[#FAF8F5] relative overflow-hidden"
    >
      {/* Dynamic light glows */}
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#3E273A]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#C5A880]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[85rem] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left: Bio Story & Info (7 columns equivalent) */}
          <div
            className={`lg:col-span-7 space-y-8 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="space-y-3">
              <span className="text-[#C5A880] text-xs uppercase tracking-[0.2em] font-sans font-bold block">
                Tu Asesora Profesional
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#3E273A] leading-tight font-medium">
                Detrás de cada firma, una <span className="italic text-[#C5A880]">alianza duradera.</span>
              </h2>
            </div>

            <div className="h-[1px] bg-gradient-to-r from-[#C5A880]/30 to-transparent w-3/4" />

            <div className="space-y-6 font-sans text-sm md:text-base text-[#3E273A]/80 font-light leading-relaxed">
              <p>
                Soy Asesor Demo, especialista en asesoría inmobiliaria de alta gama en Saltillo, Coahuila. Entiendo que la adquisición o venta de una propiedad representa uno de los hitos financieros y personales más significativos de tu vida.
              </p>
              <p>
                Mi filosofía de trabajo radica en ofrecer un servicio impecable basado en la confianza absoluta, la transparencia rigurosa y un análisis detallado del mercado local. No solo te sugiero propiedades; te acompaño a diseñar tu futuro con seguridad e inteligencia.
              </p>
            </div>

            {/* Direct details info strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 font-sans text-xs">
              <div className="flex items-center gap-3 bg-white/40 border border-white/50 rounded-2xl p-4 shadow-sm">
                <Phone className="w-5 h-5 text-[#C5A880]" />
                <div>
                  <p className="font-semibold text-[#3E273A]/60 uppercase tracking-widest text-[9px]">Llamar Directo</p>
                  <a href={`tel:${phone}`} className="font-bold text-[#3E273A] hover:text-[#C5A880]">521 000 000 0000</a>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/40 border border-white/50 rounded-2xl p-4 shadow-sm">
                <Mail className="w-5 h-5 text-[#C5A880]" />
                <div>
                  <p className="font-semibold text-[#3E273A]/60 uppercase tracking-widest text-[9px]">Correo</p>
                  <a href="mailto:contacto@agencia.com" className="font-bold text-[#3E273A] hover:text-[#C5A880] break-all">contacto@agencia.com</a>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/40 border border-white/50 rounded-2xl p-4 shadow-sm">
                <MapPin className="w-5 h-5 text-[#C5A880]" />
                <div>
                  <p className="font-semibold text-[#3E273A]/60 uppercase tracking-widest text-[9px]">Ubicación</p>
                  <p className="font-bold text-[#3E273A]">Saltillo, Coahuila</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Glassmorphic Contact Form (5 columns equivalent) */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 delay-300 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="backdrop-blur-xl bg-[#3E273A]/10 border border-white/20 rounded-3xl p-8 shadow-elegant space-y-6">
              <div className="space-y-1">
                <h3 className="font-serif text-2xl text-[#3E273A] font-semibold">Agendar Cita / Mensaje</h3>
                <p className="font-sans text-xs text-[#3E273A]/60">Escríbeme directamente y te responderé en menos de 24 horas.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                {/* Nombre */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="font-semibold text-[#3E273A]/80 uppercase tracking-wider">Nombre Completo *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Tu nombre completo..."
                    className="w-full h-10 rounded-full px-4 border border-[#3E273A]/20 bg-white/50 text-[#3E273A] placeholder-[#3E273A]/40 focus:bg-white focus:border-[#C5A880] focus:outline-none transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="font-semibold text-[#3E273A]/80 uppercase tracking-wider">Email *</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="tucorreo@ejemplo.com..."
                    className="w-full h-10 rounded-full px-4 border border-[#3E273A]/20 bg-white/50 text-[#3E273A] placeholder-[#3E273A]/40 focus:bg-white focus:border-[#C5A880] focus:outline-none transition-all duration-300"
                  />
                </div>

                {/* Teléfono */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="font-semibold text-[#3E273A]/80 uppercase tracking-wider">Teléfono / WhatsApp *</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="844 123 4567..."
                    className="w-full h-10 rounded-full px-4 border border-[#3E273A]/20 bg-white/50 text-[#3E273A] placeholder-[#3E273A]/40 focus:bg-white focus:border-[#C5A880] focus:outline-none transition-all duration-300"
                  />
                </div>

                {/* Mensaje */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="font-semibold text-[#3E273A]/80 uppercase tracking-wider">Mensaje / Requerimiento</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Cuéntame sobre la propiedad que buscas..."
                    className="w-full rounded-2xl p-4 border border-[#3E273A]/20 bg-white/50 text-[#3E273A] placeholder-[#3E273A]/40 focus:bg-white focus:border-[#C5A880] focus:outline-none transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#C5A880] hover:bg-[#b5976c] text-white uppercase text-[10px] tracking-widest font-semibold rounded-full shadow-md transition-colors duration-300 mt-2"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-1">Enviando...</span>
                  ) : (
                    <>
                      Enviar Mensaje <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ScriptStoneBio;
