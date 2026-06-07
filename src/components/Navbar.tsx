import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const { site } = useSiteUser();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const hash = href.substring(1);
      if (!isHomePage) {
        navigate('/');
        // Wait for navigation to complete before scrolling
        setTimeout(() => {
          const element = document.getElementById(hash.substring(1));
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/#filosofia', label: 'Filosofía' },
    { href: '/mapa', label: 'Propiedades' },
    { href: '/solicita-inmueble', label: 'Búsqueda Inteligente' },
    { href: '/#contacto', label: 'Contacto' },
  ];

  // Base classes for the navbar container
  const navbarContainerClasses = isScrolled
    ? 'fixed top-4 left-1/2 -translate-x-1/2 w-[92%] md:w-[85%] max-w-7xl z-50 bg-[#3E273A]/10 border border-white/20 backdrop-blur-xl rounded-full shadow-elegant px-8 py-3.5 transition-all duration-500'
    : 'fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 backdrop-blur-none border-b border-transparent transition-all duration-500';

  const textClasses = isScrolled
    ? 'text-[#3E273A]'
    : isHomePage
      ? 'text-white'
      : 'text-[#3E273A]';

  return (
    <>
      <nav className={navbarContainerClasses}>
        <div className="flex justify-between items-center w-full">
          <Link
            to="/"
            onClick={(e) => {
              if (isHomePage) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex flex-col items-start z-50"
          >
            <span className={`font-serif text-xl md:text-2xl tracking-tight leading-none ${textClasses} transition-colors duration-300 font-medium`}>
              Asesor Demo
            </span>
            <span className={`text-[9px] tracking-[0.25em] uppercase font-sans mt-0.5 ${isScrolled ? 'text-[#C5A880]' : isHomePage ? 'text-white/80' : 'text-[#C5A880]'} transition-colors duration-300`}>
              REAL ESTATE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className={`flex gap-8 text-[11px] uppercase tracking-[0.18em] font-sans font-semibold ${textClasses} transition-colors duration-300`}>
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="hover:text-[#C5A880] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C5A880] hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
            <Link
              to="/solicita-inmueble"
              className={`hidden lg:flex items-center gap-2 text-[10px] uppercase tracking-widest font-sans font-semibold rounded-full px-5 py-2.5 transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#3E273A] text-white hover:bg-[#C5A880]'
                  : 'bg-white text-[#3E273A] hover:bg-[#C5A880] hover:text-white shadow-md'
              }`}
            >
              Comenzar <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden z-50 p-2 rounded-full transition-all duration-300 ${
              isScrolled
                ? 'text-[#3E273A] hover:bg-[#3E273A]/5'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Slide-out Glass Drawer Mobile Menu */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-[360px] bg-[#3E273A]/95 border-l border-white/10 backdrop-blur-2xl text-white shadow-2xl z-50 p-8 flex flex-col justify-between transform transition-transform duration-500 ease-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-12">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-tight font-medium">Asesor Demo</span>
              <span className="text-[8px] tracking-[0.25em] text-[#C5A880] uppercase mt-0.5">REAL ESTATE</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1.5 rounded-full border border-white/10 hover:bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col gap-6 font-serif text-xl tracking-wide">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-[#C5A880] transition-colors border-b border-white/5 pb-2"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-widest text-white/50 font-sans">Contacto Directo</p>
          <a href="tel:5210000000000" className="block text-sm font-sans font-medium text-white/90 hover:text-[#C5A880]">521 000 000 0000</a>
          <a href="mailto:contacto@agencia.com" className="block text-sm font-sans font-medium text-white/90 hover:text-[#C5A880]">contacto@agencia.com</a>
          <Link
            to="/solicita-inmueble"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-6 flex items-center justify-center gap-2 w-full text-xs uppercase tracking-widest font-sans font-semibold bg-[#C5A880] text-white hover:bg-white hover:text-[#3E273A] rounded-full py-3.5 shadow-lg transition-all duration-300"
          >
            Búsqueda Inteligente <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
