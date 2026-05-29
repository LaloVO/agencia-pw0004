import { Link } from 'react-router-dom';
import PropertyCard from '@/components/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, Home } from 'lucide-react';

const SkeletonCard = () => (
  <div className="animate-pulse rounded-3xl bg-surface-dark/5 border border-white/20 p-5 space-y-4">
    <div className="aspect-[4/3] rounded-2xl bg-[#3E273A]/5" />
    <div className="h-6 bg-[#3E273A]/5 rounded w-3/4" />
    <div className="h-4 bg-[#3E273A]/5 rounded w-1/2" />
  </div>
);

const PropertiesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { properties, isLoading } = useProperties({ limit: 5 }); // Fetching 5 properties for the Bento Grid

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#FAF8F5] relative overflow-hidden"
    >
      {/* Decorative blurred auroras */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#C5A880]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[85rem] mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-3">
            <span className="text-[#C5A880] text-xs uppercase tracking-[0.2em] font-sans font-bold block">
              Selección de Propiedades
            </span>
            <h2
              className={`font-serif text-3xl md:text-5xl text-[#3E273A] transition-all duration-1000 leading-tight font-medium ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Propiedades Destacadas
            </h2>
          </div>
          <Link
            to="/mapa"
            className={`text-xs uppercase tracking-widest text-[#3E273A] hover:text-[#C5A880] font-sans font-semibold border-b border-[#3E273A] hover:border-[#C5A880] pb-1 flex items-center gap-1.5 transition-all duration-300 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Ver Inventario Completo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Bento / Grid Collage */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20 bg-white/40 border border-white/20 rounded-3xl p-8 max-w-xl mx-auto shadow-card">
            <Home className="w-12 h-12 text-[#C5A880] mx-auto mb-4 animate-pulse" />
            <h3 className="font-serif text-xl text-[#3E273A] font-semibold mb-2">Sin propiedades activas</h3>
            <p className="font-sans text-xs text-[#3E273A]/60 leading-relaxed mb-6">
              Actualmente no hay propiedades asignadas a este catálogo. Por favor, solicita propiedades a través de nuestro canal de Búsqueda Inteligente.
            </p>
            <Link
              to="/solicita-inmueble"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-semibold bg-[#3E273A] text-white hover:bg-[#C5A880] rounded-full px-6 py-3 transition-colors duration-300"
            >
              Iniciar Búsqueda Inteligente
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {/* If we have 3 or more properties, let's make an elegant asymmetrical layout */}
            {properties.length >= 3 ? (
              <>
                {/* Large Featured Card (Bento Slot 1) */}
                <div
                  className={`md:col-span-2 lg:col-span-2 transition-all duration-1000 h-full ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                >
                  <PropertyCard property={properties[0]} variant="default" />
                </div>

                {/* Smaller Side Cards (Bento Slot 2 & 3) */}
                <div className="flex flex-col justify-between gap-8 h-full">
                  {properties.slice(1, 3).map((property, index) => (
                    <div
                      key={property.id}
                      className={`transition-all duration-1000 h-full ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                      }`}
                      style={{ transitionDelay: `${(index + 1) * 200}ms` }}
                    >
                      <PropertyCard property={property} variant="compact" />
                    </div>
                  ))}
                </div>

                {/* Extra Cards (Bento Slot 4 & 5 if exist) */}
                {properties.slice(3, 5).map((property, index) => (
                  <div
                    key={property.id}
                    className={`transition-all duration-1000 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                    }`}
                    style={{ transitionDelay: `${(index + 3) * 200}ms` }}
                  >
                    <PropertyCard property={property} variant="compact" />
                  </div>
                ))}
              </>
            ) : (
              // Standard grid if less than 3 properties
              properties.map((property, index) => (
                <div
                  key={property.id}
                  className={`transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <PropertyCard property={property} variant="compact" />
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PropertiesSection;
