import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WorkflowSection from "@/components/WorkflowSection";
import PortfolioSection from "@/components/PortfolioSection";
import TeamSection from "@/components/TeamSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import {
  getAllProjectsWithPhotos,
  getExtraGalleryPhotos,
} from "@/lib/portfolioPhotos";

export default function Home() {
  const projects = getAllProjectsWithPhotos();
  const extraPhotos = getExtraGalleryPhotos();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#231F20]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WorkflowSection />
        <PortfolioSection projects={projects} extraPhotos={extraPhotos} />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
