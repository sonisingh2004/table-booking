import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SignatureDishes from '../components/SignatureDishes';
import DiningExperience from '../components/DiningExperience';
import GalleryPreview from '../components/GalleryPreview';
import Testimonials from '../components/Testimonials';
import ReservationCTA from '../components/ReservationCTA';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#211B1B]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SignatureDishes />
        <DiningExperience />
        <GalleryPreview />
        <Testimonials />
        <ReservationCTA />
      </main>
      <Footer />
    </div>
  );
}
