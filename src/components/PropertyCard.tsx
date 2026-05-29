import { Link } from 'react-router-dom';
import { Bed, Bath, Square, ArrowUpRight } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';

interface PropertyCardProps {
  property: CBFProperty;
  variant?: 'default' | 'compact' | 'grid';
}

const PropertyCard = ({ property, variant = 'default' }: PropertyCardProps) => {
  const image = property.imagenes_propiedades?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : property.id_tipo_accion === 4 ? 'Pre-Venta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(' • ') || '';

  // Compact layout (used inside sliders/grids sometimes)
  if (variant === 'compact') {
    return (
      <Link to={`/properties/${property.id}`} className="group block bg-surface border border-[#3E273A]/5 rounded-3xl overflow-hidden shadow-card hover:shadow-elegant hover:border-[#C5A880]/30 transition-all duration-500">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img src={image} alt={property.nombre} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3E273A]/80 via-transparent to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-[#C5A880] text-white text-[10px] uppercase tracking-widest font-sans font-semibold rounded-full shadow-md">
              {badge}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <span className="text-white font-sans font-semibold text-lg">
              {formatPrice(property.precio)}
            </span>
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-serif text-lg text-[#3E273A] group-hover:text-[#C5A880] transition-colors mb-1.5 truncate">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs text-[#3E273A]/60 mb-4 truncate">{location}</p>
          <div className="flex gap-4 text-xs text-[#3E273A]/70 font-sans border-t border-[#3E273A]/5 pt-3">
            {property.habitaciones != null && (
              <span className="flex items-center gap-1.5">
                <Bed className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.habitaciones} rec.
              </span>
            )}
            {property.banios != null && (
              <span className="flex items-center gap-1.5">
                <Bath className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.banios} baños
              </span>
            )}
            {property.area != null && (
              <span className="flex items-center gap-1.5">
                <Square className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.area} m²
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  // Grid layout / Default layout
  return (
    <Link to={`/properties/${property.id}`} className="group cursor-pointer block">
      <div className="relative aspect-[3/2] mb-5 overflow-hidden rounded-3xl border border-transparent group-hover:border-[#C5A880]/30 transition-all duration-500 shadow-card group-hover:shadow-elegant">
        <img src={image} alt={property.nombre} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3E273A]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 left-4">
          <span className="px-3.5 py-1.5 bg-[#C5A880] text-white text-[10px] uppercase tracking-widest font-sans font-semibold rounded-full shadow-md">
            {badge}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>
      <div className="flex justify-between items-start px-2">
        <div className="space-y-1.5 max-w-[70%]">
          <h3 className="font-serif text-xl md:text-2xl text-[#3E273A] group-hover:text-[#C5A880] transition-colors leading-tight truncate">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs text-[#3E273A]/60 truncate">
            {location}
          </p>
          <div className="flex gap-4 text-xs text-[#3E273A]/70 font-sans pt-1">
            {property.habitaciones != null && (
              <span className="flex items-center gap-1">
                <Bed className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.habitaciones} rec.
              </span>
            )}
            {property.banios != null && (
              <span className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.banios} ba.
              </span>
            )}
            {property.area != null && (
              <span className="flex items-center gap-1">
                <Square className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.area} m²
              </span>
            )}
          </div>
        </div>
        <div className="text-right">
          <span className="font-sans font-semibold text-lg md:text-xl text-[#3E273A] block">
            {formatPrice(property.precio)}
          </span>
          <span className="text-[10px] text-[#C5A880] uppercase tracking-wider font-sans font-medium mt-1 block">
            MXN
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
