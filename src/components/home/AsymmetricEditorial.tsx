import { useEffect, useRef, useState } from 'react';
import { useSiteUser } from '@/hooks/useSiteUser';
import { BadgeCheck, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AsymmetricEditorial = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { user } = useSiteUser();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const profileImage = user?.imagen_perfil_usuario || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop';

  return (
    <section
      id="filosofia"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 bg-[#FAF8F5] relative overflow-hidden"
    >
      {/* Decorative blurred gold glow */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#C5A880]/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-[85rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left: Portrait Photo with Double Frame Border (60% equivalent column) */}
        <div
          className={`lg:col-span-5 relative transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
        >
          {/* External decorative double frame */}
          <div className="absolute -inset-4 border border-[#C5A880]/30 rounded-3xl pointer-events-none transform translate-x-2 translate-y-2 z-0" />
          
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-elegant border border-white/40 bg-[#3E273A]/5 z-10">
            <img
              src={profileImage}
              alt="Bere González - Asesora Inmobiliaria"
              className="w-full h-full object-cover object-center filter grayscale-[15%] transition-transform duration-[2000ms] hover:scale-105"
            />
            {/* Soft dark vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#291826]/40 via-transparent to-transparent pointer-events-none" />
            
            {/* Signature Floating Badge */}
            <div className="absolute bottom-6 left-6 right-6 backdrop-blur-xl bg-white/40 border border-white/50 rounded-2xl p-4 shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C5A880] flex items-center justify-center text-white">
                <BadgeCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#3E273A]/60 font-sans font-semibold">Asesora Certificada</p>
                <p className="text-sm text-[#3E273A] font-serif font-bold">Saltillo, Coahuila</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial statement and USP (40% equivalent column) */}
        <div
          className={`lg:col-span-7 space-y-8 transition-all duration-1000 delay-300 ease-out ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}
        >
          <div className="space-y-3">
            <span className="text-[#C5A880] text-xs uppercase tracking-[0.2em] font-sans font-bold block">
              Filosofía de Trabajo
            </span>
            <h2 className="font-serif text-3xl md:text-5xl leading-tight text-[#3E273A] font-medium">
              Asesoría Inmobiliaria de confianza y <span className="italic text-[#C5A880]">alta experiencia.</span>
            </h2>
          </div>

          <div className="h-[1px] bg-gradient-to-r from-[#C5A880]/30 to-transparent w-3/4" />

          <p className="font-sans text-sm md:text-base text-[#3E273A]/80 font-light leading-relaxed">
            Mi misión es acompañarte en cada etapa de la adquisición, renta o venta de tus propiedades, asegurando que cada paso sea sólido, transparente y esté alineado con tus objetivos.
          </p>

          {/* Slogan block */}
          <div className="bg-[#3E273A]/5 border-l-2 border-[#C5A880] p-6 rounded-r-2xl space-y-2">
            <p className="font-serif text-lg italic text-[#3E273A]/90 font-medium">
              "Tu inversión, mi compromiso."
            </p>
            <p className="text-xs text-[#3E273A]/60 font-sans">
              Es el principio rector que define cada una de mis operaciones. Tu patrimonio está en manos expertas.
            </p>
          </div>

          {/* Interactive Bento differential features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C5A880]" />
                <h3 className="font-sans font-semibold text-xs uppercase tracking-widest text-[#3E273A]">
                  Servicio Exclusivo
                </h3>
              </div>
              <p className="font-sans text-xs text-[#3E273A]/70 leading-relaxed font-light">
                Atención 1 a 1 de principio a fin, analizando detalladamente tus necesidades para sugerirte solo opciones óptimas.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-[#C5A880]" />
                <h3 className="font-sans font-semibold text-xs uppercase tracking-widest text-[#3E273A]">
                  Conexión del Mercado
                </h3>
              </div>
              <p className="font-sans text-xs text-[#3E273A]/70 leading-relaxed font-light">
                Amplia cartera en zonas residenciales exclusivas de Saltillo como Privanzas, San Patricio y Alpes.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              to="/solicita-inmueble"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-semibold bg-[#3E273A] text-white hover:bg-[#C5A880] rounded-full px-7 py-3.5 shadow-md hover:shadow-lg transition-all duration-300"
            >
              Comenzar Búsqueda Inteligente <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsymmetricEditorial;
