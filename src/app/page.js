import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PackagesSection from "@/components/PackagesSection";
import WorkflowSection from "@/components/WorkflowSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ResourcesSection from "@/components/ResourcesSection";
import TeamSection from "@/components/TeamSection";
import FaqSection from "@/components/FaqSection";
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
        <PackagesSection />
        <WorkflowSection />
        <PortfolioSection projects={projects} extraPhotos={extraPhotos} />
        <TestimonialsSection />
        <ResourcesSection />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
