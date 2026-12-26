import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HotelBookingIntro from '../components/HotelBookingIntro';
import StayExperienceSection from '../components/StayExperienceSection';
import RestaurantExperienceSection from '../components/RestaurantExperienceSection';
import ExperiencesAmenitiesSection from '../components/ExperiencesAmenitiesSection';
import GalleryPreview from '../components/GalleryPreview';
import LocationContactSection from '../components/LocationContactSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#241B1A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HotelBookingIntro />
        <StayExperienceSection />
        <RestaurantExperienceSection />
        <ExperiencesAmenitiesSection />
        <GalleryPreview />
        <LocationContactSection />
      </main>
      <Footer />
    </div>
  );
}
