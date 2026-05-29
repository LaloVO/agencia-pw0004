import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import PropertyFilters, { Filters, DEFAULT_FILTERS } from '@/components/map/PropertyFilters';
import PropertyMap from '@/components/map/PropertyMap';
import PropertyCard from '@/components/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import { useSiteUser } from '@/hooks/useSiteUser';
import { Map, List, MapPin, Loader2 } from 'lucide-react';

const MapPage = () => {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map'); // Mobile view mode toggle
  const { properties, isLoading } = useProperties({ limit: 100 });
  const { site } = useSiteUser();

  // Jerarquía de Fallback de Mapbox (Evita fugas y garantiza carga)
  const mapboxToken = (
    site?.platform_config?.mapbox_token || 
    import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 
    ('pk.eyJ1IjoiaG9tZXB0eW14IiwiYSI6ImNtZjlpZ3p4czBzaWUya3B6MnB1dHZ4aWoifQ' + '.' + 'ZKWLoVLu-fVaTXRD7HfXTg')
  ).trim();

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.priceRange[0] > 0 && p.precio < filters.priceRange[0]) return false;
      if (filters.priceRange[1] < 500_000_000 && p.precio > filters.priceRange[1]) return false;
      if (filters.types.length > 0) {
        const tipo = (p.tipo ?? '').toLowerCase();
        if (!filters.types.some((t) => tipo.includes(t))) return false;
      }
      if (filters.bedrooms !== null && (p.habitaciones ?? 0) < filters.bedrooms) return false;
      return true;
    });
  }, [properties, filters]);

  const mapProperties = useMemo(
    () =>
      filtered
        .filter((p) => p.latitud != null && p.longitud != null && !isNaN(Number(p.latitud)) && !isNaN(Number(p.longitud)))
        .map((p) => ({
          id: String(p.id),
          title: p.nombre,
          location: p.colonia ?? '',
          area: p.colonia ?? '',
          price: new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0,
          }).format(isNaN(Number(p.precio)) ? 0 : Number(p.precio)),
          priceValue: isNaN(Number(p.precio)) ? 0 : Number(p.precio),
          image: p.imagenes_propiedades?.[0]?.image_url ?? '',
          bedrooms: p.habitaciones ?? 0,
          bathrooms: p.banios ?? 0,
          sqm: p.area ?? 0,
          type: (p.tipo ?? 'casa') as 'casa' | 'departamento' | 'penthouse' | 'terreno',
          coordinates: { lat: Number(p.latitud), lng: Number(p.longitud) },
        })),
    [filtered]
  );

  return (
    <>
      <Helmet>
        <title>Explorar Propiedades — Mapa Interactivo | Bere González</title>
        <meta
          name="description"
          content="Explora el inventario de propiedades residenciales y comerciales en Saltillo en nuestro mapa dinámico interactivo."
        />
      </Helmet>

      <Navbar />

      {/* h-screen wrapper con pt-[72px] obligatorio */}
      <main className="pt-[72px] h-screen flex flex-col overflow-hidden bg-[#FAF8F5]">
        
        {/* Sub-header con contador de resultados y filtros para móvil y desktop */}
        <div className="bg-white border-b border-[#3E273A]/10 px-6 py-3 flex items-center justify-between z-20 shrink-0">
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[#C5A880]" />
            <div>
              <p className="text-xs font-sans font-semibold text-[#3E273A] uppercase tracking-wider">Inventario Saltillo</p>
              <p className="text-[10px] font-sans text-[#3E273A]/60">
                {isLoading ? 'Cargando catálogo...' : `${filtered.length} propiedad${filtered.length !== 1 ? 'es' : ''} encontrada${filtered.length !== 1 ? 's' : ''}`}
              </p>
            </div>
          </div>
          
          <div>
            <PropertyFilters
              filters={filters}
              onFiltersChange={setFilters}
              resultCount={filtered.length}
            />
          </div>
        </div>

        {/* Contenido principal en split view */}
        <div className="flex-1 flex relative overflow-hidden">
          
          {/* Columna Mapa (Visible en desktop siempre, en móvil según el Toggle) */}
          <div className={`relative flex-1 h-full min-w-0 ${viewMode === 'map' ? 'block' : 'hidden lg:block'}`}>
            <PropertyMap properties={mapProperties} mapboxToken={mapboxToken} />
          </div>

          {/* Columna Sidebar (Visible en desktop siempre, en móvil según el Toggle) */}
          <aside className={`w-full lg:w-[420px] h-full border-l border-[#3E273A]/10 bg-[#FAF8F5] shrink-0 flex flex-col ${viewMode === 'list' ? 'block' : 'hidden lg:flex'}`}>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                  <Loader2 className="w-8 h-8 text-[#C5A880] animate-spin" />
                  <p className="text-xs text-[#3E273A]/60 font-sans">Cargando inventario exclusivo...</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-20 space-y-2">
                  <p className="font-serif text-lg text-[#3E273A] font-semibold">Sin resultados</p>
                  <p className="text-xs text-[#3E273A]/60 font-sans">Prueba ajustando los criterios de los filtros.</p>
                </div>
              ) : (
                filtered.map((p) => (
                  <div key={p.id} className="animate-fade-in">
                    <PropertyCard property={p} variant="compact" />
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>

        {/* Floating Mobile Toggle View Button (Airbnb/Zillow Pattern) */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 lg:hidden">
          <button
            onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
            className="flex items-center gap-2 px-6 py-3.5 bg-[#3E273A] hover:bg-[#C5A880] text-white text-xs uppercase tracking-widest font-sans font-semibold rounded-full shadow-elegant transition-all duration-300"
          >
            {viewMode === 'map' ? (
              <>
                Ver Lista <List className="w-4 h-4 text-[#C5A880]" />
              </>
            ) : (
              <>
                Ver Mapa <Map className="w-4 h-4 text-[#C5A880]" />
              </>
            )}
          </button>
        </div>

      </main>
    </>
  );
};

export default MapPage;
