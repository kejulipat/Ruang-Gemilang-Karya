import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioShowcaseClient from "@/components/PortfolioShowcaseClient";
import {
  getAllProjectsWithPhotos,
  getExtraGalleryPhotos,
} from "@/lib/portfolioPhotos";

export const metadata = {
  title: "Showcase Portofolio | PT Ruang Gemilang Kreatif",
  description:
    "Galeri visual dan studi kasus PT Ruang Gemilang Kreatif. Telusuri banyak foto karya UMKM dengan auto-crop seragam, filter kategori, dan penampil ukuran penuh.",
};

export default function PortfolioShowcasePage() {
  const projects = getAllProjectsWithPhotos();
  const extraPhotos = getExtraGalleryPhotos();

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F0] text-[#231F20]">
      <Navbar />
      <main className="flex-1">
        <PortfolioShowcaseClient
          projects={projects}
          extraPhotos={extraPhotos}
        />
      </main>
      <Footer />
    </div>
  );
}
