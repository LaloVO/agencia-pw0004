import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormularioMultiStep from "@/components/home/FormularioMultiStep";
import { useSiteUser } from "@/hooks/useSiteUser";
import { Sparkles } from "lucide-react";

export default function SolicitaInmueble() {
  const { user } = useSiteUser();

  return (
    <>
      <Helmet>
        <title>Búsqueda Inteligente | Bere González — Real Estate</title>
        <meta
          name="description"
          content="Completa nuestra solicitud inteligente de 6 pasos para encontrar tu propiedad ideal en Saltillo. Evaluamos tu estilo de vida para una recomendación perfecta."
        />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5] pt-28 pb-20 relative overflow-hidden">
        {/* Decorative Background Auras */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#C5A880]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#3E273A]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          
          {/* Header de la Sección */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-white/50 border border-[#3E273A]/10 rounded-full shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-[#3E273A] uppercase">
                Patrimonio a tu medida
              </span>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl text-[#3E273A] font-medium tracking-tight">
              Búsqueda Inteligente Inmobiliaria
            </h1>
            <p className="font-sans text-xs md:text-sm text-[#3E273A]/70 max-w-2xl mx-auto leading-relaxed font-light">
              Cuéntanos sobre tu rutina de vida, presupuesto y expediente de compra o renta. Bere González buscará y filtrará las mejores residencias en Saltillo para ti de forma personalizada.
            </p>
          </div>

          {/* Formulario MultiStep */}
          <div className="relative">
            {/* Soft gold border shadow frame around the form */}
            <div className="absolute -inset-2 bg-gradient-to-r from-[#C5A880]/10 to-[#3E273A]/5 rounded-[2.5rem] blur-xl opacity-50 -z-10 pointer-events-none" />
            
            <FormularioMultiStep />
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
