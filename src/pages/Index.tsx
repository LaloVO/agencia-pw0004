import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroPlumCinematic from '@/components/home/HeroPlumCinematic';
import AsymmetricEditorial from '@/components/home/AsymmetricEditorial';
import PremiumStatStrip from '@/components/home/PremiumStatStrip';
import PropertiesSection from '@/components/home/PropertiesSection';
import ScriptStoneBio from '@/components/home/ScriptStoneBio';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Bere González — Real Estate | Saltillo & Coahuila</title>
        <meta
          name="description"
          content="Compra, venta o renta de propiedades residenciales y comerciales en Saltillo con Bere González. Asesoría de confianza, experiencia y eslogan verificado."
        />
      </Helmet>

      <Navbar />

      <main className="bg-[#FAF8F5]">
        <HeroPlumCinematic />
        <AsymmetricEditorial />
        <PremiumStatStrip />
        <PropertiesSection />
        <ScriptStoneBio />
      </main>

      <Footer />
    </>
  );
};

export default Index;
