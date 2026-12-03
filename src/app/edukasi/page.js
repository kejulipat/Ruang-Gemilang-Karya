import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EdukasiClient from "@/components/EdukasiClient";

export const metadata = {
  title: "Pusat Edukasi & Literasi UMKM | PT Ruang Gemilang Kreatif",
  description:
    "Checklist Kesiapan UMKM Naik Kelas interaktif, 3 program workshop literasi digital praktis, serta panduan ringkas branding, konten, dan toko online.",
};

export default function EdukasiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F0] text-[#231F20]">
      <Navbar />
      <main className="flex-1">
        <EdukasiClient />
      </main>
      <Footer />
    </div>
  );
}
