/**
 * Robots.txt configuration for PT Ruang Gemilang Kreatif.
 * @returns {import("next").MetadataRoute.Robots}
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://ruang2k.vercel.app/sitemap.xml",
  };
}
