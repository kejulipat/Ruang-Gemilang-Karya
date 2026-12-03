import fs from "node:fs";
import path from "node:path";
import { portfolioProjects } from "@/data/portfolio";

const PORTFOLIO_ROOT = path.join(process.cwd(), "public", "portfolio");
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg"]);

function formatFilenameCaption(filename) {
  const withoutExt = filename.replace(/\.[^/.]+$/, "");
  const withoutPrefix = withoutExt.replace(/^\d+[-_\s]*/, "");
  const spaced = withoutPrefix.replace(/[-_]+/g, " ").trim();
  if (!spaced) return withoutExt;
  return spaced.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function formatFolderTitle(folderName) {
  return folderName
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function scanPortfolioFolder(folderName) {
  const targetDir = path.join(PORTFOLIO_ROOT, folderName);
  if (!fs.existsSync(targetDir)) return [];

  let entries = [];
  try {
    entries = fs.readdirSync(targetDir, { withFileTypes: true });
  } catch {
    return [];
  }

  return entries
    .filter((entry) => {
      if (!entry.isFile()) return false;
      const ext = path.extname(entry.name).toLowerCase();
      return IMAGE_EXTENSIONS.has(ext);
    })
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
}

function buildRealPhotos(folderName, files, project) {
  const metaMap = project.photoMeta || {};
  return files.map((filename, index) => {
    const meta = metaMap[filename] || {};
    const caption = meta.caption || formatFilenameCaption(filename);
    return {
      id: `${project.id}-photo-${index + 1}`,
      filename,
      src: `/portfolio/${encodeURIComponent(folderName)}/${encodeURIComponent(filename)}`,
      alt: meta.alt || `${project.title}: ${caption}`,
      caption,
      cropPosition: meta.cropPosition || "object-center",
      isPlaceholder: false,
      expectedPath: `public/portfolio/${folderName}/`,
      projectId: project.id,
      projectTitle: project.title,
      projectStatus: project.status,
      categories: project.categories,
    };
  });
}

function buildPlaceholderPhotos(project) {
  const slots = project.placeholderPhotos || [];
  return slots.map((slot) => ({
    ...slot,
    src: null,
    isPlaceholder: true,
    projectId: project.id,
    projectTitle: project.title,
    projectStatus: project.status,
    categories: project.categories,
  }));
}

export function getAllProjectsWithPhotos() {
  const knownIds = new Set(portfolioProjects.map((project) => project.id));

  const enrichedKnown = portfolioProjects.map((project) => {
    const files = scanPortfolioFolder(project.id);
    const hasRealPhotos = files.length > 0;
    const photos = hasRealPhotos
      ? buildRealPhotos(project.id, files, project)
      : buildPlaceholderPhotos(project);

    return {
      ...project,
      hasRealPhotos,
      photoCount: photos.length,
      realPhotoCount: hasRealPhotos ? files.length : 0,
      photos,
    };
  });

  if (!fs.existsSync(PORTFOLIO_ROOT)) {
    return enrichedKnown;
  }

  let subdirs = [];
  try {
    subdirs = fs
      .readdirSync(PORTFOLIO_ROOT, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .filter((name) => name !== "galeri" && !knownIds.has(name) && !name.startsWith("."))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
  } catch {
    subdirs = [];
  }

  const dynamicProjects = subdirs
    .map((folderName) => {
      const files = scanPortfolioFolder(folderName);
      if (files.length === 0) return null;

      const title = formatFolderTitle(folderName);
      const baseProject = {
        id: folderName,
        title,
        subtitle: `Album Dokumentasi Karya ${title}`,
        status: "Proyek Nyata",
        categories: ["Branding & Visual"],
        clientType: "Dokumentasi Karya Lokal",
        periodLabel: `${files.length} Foto Tersimpan`,
        summary: `Kumpulan dokumentasi foto lokal untuk proyek ${title} yang dibaca otomatis dari folder public/portfolio/${folderName}/.`,
        challenge:
          "Menampilkan dokumentasi visual proyek dengan dimensi foto beragam secara seragam tanpa memotong detail penting saat dilihat penuh.",
        solution:
          "Foto di-crop otomatis dengan rasio yang konsisten di galeri dan dapat dibuka penuh dalam mode penampil asli (tanpa crop).",
        servicesUsed: ["Branding & Visual", "Dokumentasi Karya"],
        metrics: [
          {
            value: String(files.length),
            label: "Foto Lokal",
            detail: `Terdeteksi otomatis di public/portfolio/${folderName}/`,
          },
        ],
        photoMeta: {},
        beforeAfter: {
          hasPhotos: true,
          note: `Menampilkan ${files.length} foto lokal dari folder public/portfolio/${folderName}/.`,
          beforeSummary: "Aset visual mentah dengan ukuran dan orientasi beragam.",
          afterSummary: "Ditampilkan terkurasi dalam kartu horizontal dan halaman showcase penuh.",
        },
      };

      const photos = buildRealPhotos(folderName, files, baseProject);
      return {
        ...baseProject,
        hasRealPhotos: true,
        photoCount: photos.length,
        realPhotoCount: files.length,
        photos,
      };
    })
    .filter(Boolean);

  return [...enrichedKnown, ...dynamicProjects];
}

export function getExtraGalleryPhotos() {
  const files = scanPortfolioFolder("galeri");
  if (files.length === 0) return [];

  return files.map((filename, index) => {
    const caption = formatFilenameCaption(filename);
    return {
      id: `galeri-extra-${index + 1}`,
      filename,
      src: `/portfolio/galeri/${encodeURIComponent(filename)}`,
      alt: `Galeri Karya Ruang Gemilang Kreatif: ${caption}`,
      caption,
      cropPosition: "object-center",
      isPlaceholder: false,
      expectedPath: "public/portfolio/galeri/",
      projectId: "galeri",
      projectTitle: "Galeri Tambahan",
      projectStatus: "Proyek Nyata",
      categories: ["Branding & Visual"],
    };
  });
}

export function getProjectByIdWithPhotos(id) {
  const allProjects = getAllProjectsWithPhotos();
  return allProjects.find((project) => project.id === id) || null;
}
