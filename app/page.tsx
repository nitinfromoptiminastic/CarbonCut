import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import CompanyLogos from '../components/CompanyLogos';
import FeaturesSection from '../components/FeaturesSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <CompanyLogos />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
