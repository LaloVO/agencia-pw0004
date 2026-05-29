import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5]">
      <div className="text-center bg-white border border-[#3E273A]/10 p-8 rounded-3xl shadow-card">
        <h1 className="mb-4 text-5xl font-serif font-bold text-[#3E273A]">404</h1>
        <p className="mb-6 text-sm text-[#3E273A]/60 font-sans">Lo sentimos, la página que buscas no existe.</p>
        <a href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-semibold bg-[#3E273A] text-white hover:bg-[#C5A880] rounded-full px-6 py-3 transition-colors duration-300">
          Volver al Inicio
        </a>
      </div>
    </div>
  );
};

export default NotFound;
