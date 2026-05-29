import { Search, Home, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HeroPlumCinematic = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [operationType, setOperationType] = useState<'comprar' | 'rentar'>('comprar');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = () => {
    // Navigate to mapa with search params
    const typeId = operationType === 'comprar' ? '1' : '2';
    navigate(`/mapa?query=${encodeURIComponent(searchQuery)}&tipo_accion=${typeId}`);
  };

  return (
    <header className="relative w-full h-screen overflow-hidden flex items-center justify-start px-6 md:px-12 lg:px-24">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-[125%] bg-cover bg-center transition-transform duration-700 ease-out"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop')`,
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        {/* Plum and dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#291826]/75 via-[#291826]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#291826]/85 via-transparent to-transparent" />
      </div>

      {/* Floating Plum & Glass Card */}
      <div className="relative z-10 w-full max-w-4xl mt-12">
        <div
          className={`backdrop-blur-xl bg-[#3E273A]/15 border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)] space-y-8 max-w-2xl transition-all duration-[1200ms] ease-out ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
          }`}
        >
          {/* Logo Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[#C5A880] text-[10px] tracking-[0.2em] uppercase font-sans font-semibold">
            <Home className="w-3.5 h-3.5" />
            Asesoría de Confianza
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="font-serif text-4xl md:text-6xl text-white leading-[1.15] drop-shadow-md">
              Tu inversión, <br />
              <span className="italic font-light text-[#C5A880]">mi compromiso.</span>
            </h1>
            <p className="text-white/70 text-xs md:text-sm font-sans max-w-md leading-relaxed">
              Encuentra residencias exclusivas y terrenos premium en Saltillo con el respaldo de una asesoría profesional, honesta y de alta gama.
            </p>
          </div>

          {/* Luxury Search Bar */}
          <div className="space-y-4 pt-2">
            {/* Toggle */}
            <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-full w-fit">
              <button
                onClick={() => setOperationType('comprar')}
                className={`px-5 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-semibold transition-all duration-300 ${
                  operationType === 'comprar' ? 'bg-[#C5A880] text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                Comprar
              </button>
              <button
                onClick={() => setOperationType('rentar')}
                className={`px-5 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-semibold transition-all duration-300 ${
                  operationType === 'rentar' ? 'bg-[#C5A880] text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                Rentar
              </button>
            </div>

            {/* Input Bar */}
            <div className="flex flex-col sm:flex-row gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-full shadow-lg">
              <div className="flex-1 flex items-center bg-white rounded-full px-5 py-3">
                <Search className="w-4 h-4 text-[#3E273A]/60 mr-2.5" />
                <input
                  type="text"
                  placeholder="Fraccionamiento, zona o colonia..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="bg-transparent w-full outline-none text-[#3E273A] placeholder-[#3E273A]/40 font-sans text-xs md:text-sm"
                />
              </div>
              <button
                onClick={handleSearch}
                className="px-6 py-3 rounded-full bg-[#C5A880] hover:bg-[#b5976c] text-white font-sans uppercase text-[10px] tracking-widest font-semibold flex items-center justify-center gap-1.5 transition-colors duration-300 shadow-md"
              >
                Buscar <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeroPlumCinematic;
