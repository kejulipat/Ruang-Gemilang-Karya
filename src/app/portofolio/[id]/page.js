import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectGalleryClient from "@/components/ProjectGalleryClient";
import {
  getAllProjectsWithPhotos,
  getProjectByIdWithPhotos,
} from "@/lib/portfolioPhotos";

export async function generateStaticParams() {
  const projects = getAllProjectsWithPhotos();
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getProjectByIdWithPhotos(id);

  if (!project) {
    return {
      title: "Proyek Tidak Ditemukan | PT Ruang Gemilang Kreatif",
    };
  }

  return {
    title: `${project.title} | Showcase Portofolio PT Ruang Gemilang Kreatif`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const project = getProjectByIdWithPhotos(id);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjectsWithPhotos();
  const otherProjects = allProjects.filter((item) => item.id !== project.id);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F0] text-[#231F20]">
      <Navbar />
      <main className="flex-1">
        <ProjectGalleryClient
          project={project}
          otherProjects={otherProjects}
        />
      </main>
      <Footer />
    </div>
  );
}
