
import Navbar from './components/Navbar/Navbar';
import HeroCarousel from './components/HeroCarousel/HeroCarousel';
import ContentGrid from './components/ContentGrid/ContentGrid';
import BestSellers from './components/BestSellers/BestSellers';
import Footer from './components/Footer/Footer';

export default function Home() {
  return (
    <div className="home-container">
      <Navbar />
      <HeroCarousel />
      <ContentGrid />
      <BestSellers title="Best Sellers in Electronics" />
      <BestSellers title="Books | Up to 60% off" />
      <BestSellers title="Kitchen & Dining | Starting ₹99" />
      <Footer />
    </div>
  );
}
