import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, MessageSquare, Sparkles, ChevronRight, Phone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchProperty, formatPrice } from '@/lib/cbf';
import { useSiteUser } from '@/hooks/useSiteUser';
import { Loader2 } from 'lucide-react';

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useSiteUser();

  const { data: property, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });

  const whatsappNumber = user?.telefono_usuario?.replace(/\D/g, '') || '5210000000000';
  const whatsappMsg = property
    ? encodeURIComponent(`Hola Asesor Demo, me interesa la propiedad "${property.nombre}" (ID: ${property.id}). ¿Me podrías dar más información?`)
    : '';
  const whatsappUrl = `https://wa.me/52${whatsappNumber}?text=${whatsappMsg}`;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen bg-[#FAF8F5] px-6 md:px-12 flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-10 h-10 text-[#C5A880] animate-spin" />
          <p className="text-xs text-[#3E273A]/60 font-sans tracking-widest uppercase">Cargando detalles de propiedad...</p>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
          <div className="text-center max-w-md bg-white border border-[#3E273A]/10 p-8 rounded-3xl shadow-card space-y-4">
            <p className="font-serif text-2xl text-[#3E273A] font-semibold">Propiedad no encontrada</p>
            <p className="text-xs text-[#3E273A]/60 font-sans">
              Es posible que esta propiedad haya sido vendida o rentada recientemente.
            </p>
            <Link
              to="/mapa"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-semibold bg-[#3E273A] text-white hover:bg-[#C5A880] rounded-full px-6 py-3 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4" /> Ver Catálogo Completo
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = property.imagenes_propiedades ?? [];
  const mainImage = images[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : property.id_tipo_accion === 4 ? 'Pre-Venta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(', ');

  return (
    <>
      <Helmet>
        <title>{property.nombre} | Asesor Demo — Real Estate</title>
        <meta name="description" content={property.descripcion ?? property.nombre} />
      </Helmet>

      <Navbar />

      {/* h-screen wrapper con pt-24 obligatorio para scroll normal */}
      <main className="pt-24 min-h-screen bg-[#FAF8F5] pb-24">
        
        {/* Breadcrumbs / Back navigation */}
        <div className="px-6 md:px-12 max-w-[90rem] mx-auto py-4 flex items-center justify-between font-sans text-xs">
          <Link
            to="/mapa"
            className="inline-flex items-center gap-1.5 text-[#3E273A]/60 hover:text-[#C5A880] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inventario
          </Link>
          <div className="hidden sm:flex items-center gap-1.5 text-[#3E273A]/40 uppercase tracking-widest text-[9px] font-semibold">
            <span>Inicio</span>
            <ChevronRight className="w-3 h-3" />
            <span>Propiedades</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#3E273A]">{property.nombre}</span>
          </div>
        </div>

        {/* Premium Image Gallery (Grid layout) */}
        <div className="px-6 md:px-12 max-w-[90rem] mx-auto mb-12">
          {images.length > 1 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-3xl overflow-hidden shadow-elegant border border-white/40">
              <div className="md:col-span-2 aspect-[3/2] overflow-hidden">
                <img
                  src={mainImage}
                  alt={property.nombre}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <div className="flex flex-col gap-4 h-full">
                {images.slice(1, 3).map((img, i) => (
                  <div key={i} className="flex-1 aspect-[3/2] md:aspect-auto overflow-hidden">
                    <img
                      src={img.image_url}
                      alt={`${property.nombre} ${i + 2}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-3xl overflow-hidden aspect-[21/9] shadow-elegant border border-white/40">
              <img
                src={mainImage}
                alt={property.nombre}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="px-6 md:px-12 max-w-[90rem] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* Details Column (Left - 2cols) */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Badges & Title */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1.5 bg-[#C5A880] text-white text-[10px] uppercase tracking-widest font-sans font-semibold rounded-full shadow-md">
                    {badge}
                  </span>
                  {property.tipo && (
                    <span className="px-3.5 py-1.5 bg-[#3E273A]/5 border border-[#3E273A]/10 text-[#3E273A]/80 text-[10px] uppercase tracking-widest font-sans font-semibold rounded-full capitalize">
                      {property.tipo}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-3xl md:text-5xl text-[#3E273A] font-medium leading-tight">
                  {property.nombre}
                </h1>

                {location && (
                  <p className="flex items-center gap-2 text-[#3E273A]/60 font-sans text-sm">
                    <MapPin className="w-4.5 h-4.5 text-[#C5A880]" />
                    {location}
                  </p>
                )}
              </div>

              <div className="h-[1px] bg-gradient-to-r from-[#C5A880]/30 to-transparent w-full" />

              {/* Stats Bento Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {property.habitaciones != null && (
                  <div className="bg-white border border-[#3E273A]/5 rounded-2xl p-5 text-center shadow-sm">
                    <Bed className="w-5 h-5 mx-auto mb-1.5 text-[#C5A880]" />
                    <p className="font-serif text-2xl text-[#3E273A] font-bold">{property.habitaciones}</p>
                    <p className="text-[10px] uppercase tracking-widest text-[#3E273A]/60 font-sans mt-0.5">Recámaras</p>
                  </div>
                )}
                {property.banios != null && (
                  <div className="bg-white border border-[#3E273A]/5 rounded-2xl p-5 text-center shadow-sm">
                    <Bath className="w-5 h-5 mx-auto mb-1.5 text-[#C5A880]" />
                    <p className="font-serif text-2xl text-[#3E273A] font-bold">{property.banios}</p>
                    <p className="text-[10px] uppercase tracking-widest text-[#3E273A]/60 font-sans mt-0.5">Baños</p>
                  </div>
                )}
                {property.area != null && (
                  <div className="bg-white border border-[#3E273A]/5 rounded-2xl p-5 text-center shadow-sm">
                    <Square className="w-5 h-5 mx-auto mb-1.5 text-[#C5A880]" />
                    <p className="font-serif text-2xl text-[#3E273A] font-bold">{property.area}</p>
                    <p className="text-[10px] uppercase tracking-widest text-[#3E273A]/60 font-sans mt-0.5">Metros ²</p>
                  </div>
                )}
                {property.estacionamientos != null && (
                  <div className="bg-white border border-[#3E273A]/5 rounded-2xl p-5 text-center shadow-sm">
                    <Car className="w-5 h-5 mx-auto mb-1.5 text-[#C5A880]" />
                    <p className="font-serif text-2xl text-[#3E273A] font-bold">{property.estacionamientos}</p>
                    <p className="text-[10px] uppercase tracking-widest text-[#3E273A]/60 font-sans mt-0.5">Cochera</p>
                  </div>
                )}
              </div>

              {/* Description */}
              {property.descripcion && (
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl text-[#3E273A] font-semibold">Descripción</h3>
                  <p className="font-sans text-sm md:text-base text-[#3E273A]/80 leading-relaxed font-light whitespace-pre-line bg-white/40 border border-[#3E273A]/5 rounded-3xl p-6 shadow-sm">
                    {property.descripcion}
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar Sticky Panel (Right - 1col) */}
            <div className="lg:col-span-1 lg:sticky lg:top-28">
              <div className="bg-[#3E273A]/5 border border-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-elegant space-y-6">
                
                {/* Price block */}
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#3E273A]/60 font-sans font-semibold block mb-1">Precio de Listado</span>
                  <p className="font-sans font-bold text-3xl md:text-4xl text-[#3E273A]">{formatPrice(property.precio)}</p>
                  <p className="text-[10px] text-[#C5A880] font-sans font-semibold uppercase tracking-wider mt-1.5">
                    {badge === 'Renta' ? 'Mantenimiento mensual incluido' : 'Único pago total'}
                  </p>
                </div>

                <div className="h-[1px] bg-[#3E273A]/10 w-full" />

                {/* Profile card link */}
                <div className="flex items-center gap-4">
                  {user?.imagen_perfil_usuario ? (
                    <img
                      src={user.imagen_perfil_usuario}
                      alt="Asesor Demo"
                      className="w-12 h-12 rounded-full object-cover shadow-sm border border-white/50"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#C5A880] text-white flex items-center justify-center font-serif text-lg font-semibold shadow-sm">
                      B
                    </div>
                  )}
                  <div>
                    <p className="font-serif font-bold text-[#3E273A] text-base leading-tight">Asesor Demo</p>
                    <p className="font-sans text-[10px] text-[#C5A880] uppercase tracking-widest font-semibold mt-0.5">Asesora Inmobiliaria</p>
                  </div>
                </div>

                {/* CTAs */}
                <div className="space-y-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#C5A880] hover:bg-[#b5976c] text-white uppercase text-[10px] tracking-widest font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Enviar WhatsApp
                  </a>

                  <a
                    href={`tel:${whatsappNumber}`}
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-white border border-[#3E273A]/20 text-[#3E273A] hover:bg-[#3E273A] hover:text-white uppercase text-[10px] tracking-widest font-semibold rounded-full shadow-sm transition-all duration-300"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Llamar al Asesor
                  </a>
                </div>

                <div className="h-[1px] bg-[#3E273A]/10 w-full" />

                {/* Search CTA */}
                <div className="space-y-4 text-center bg-white/40 p-5 rounded-2xl border border-white/50">
                  <h4 className="font-serif text-lg text-[#3E273A] font-semibold">¿Buscas algo diferente?</h4>
                  <p className="font-sans text-[11px] text-[#3E273A]/70 leading-relaxed font-light">
                    Completa nuestra encuesta rápida inteligente de 6 pasos para recibir opciones a tu medida.
                  </p>
                  <Link
                    to="/solicita-inmueble"
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 bg-[#3E273A] hover:bg-[#C5A880] text-white uppercase text-[9px] tracking-widest font-semibold rounded-full shadow-md transition-all duration-300"
                  >
                    <Sparkles className="w-3 h-3 text-[#C5A880]" />
                    Búsqueda Inteligente
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>

      </main>

      <Footer />
    </>
  );
};

export default PropertyDetail;
