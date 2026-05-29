import { useEffect, useRef, useState } from 'react';

const PremiumStatStrip = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  const stats = [
    { value: '10+', label: 'Años de Experiencia' },
    { value: '150+', label: 'Cierres Exitosos' },
    { value: '100%', label: 'Confianza & Éxito' },
    { value: 'Saltillo', label: 'Cobertura del Norte' },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-[#291826] border-y border-white/5 py-16 md:py-20 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Soft circular aura background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C5A880]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[85rem] mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 lg:divide-x lg:divide-white/10">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`text-center space-y-2.5 transition-all duration-1000 transform px-4 ${
                isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <p className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#C5A880]">
                {stat.value}
              </p>
              <div className="w-8 h-[1px] bg-[#C5A880]/30 mx-auto" />
              <p className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PremiumStatStrip;
