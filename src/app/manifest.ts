import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Umer Ejaz, Next.js & MERN Developer",
    short_name: "Umer Ejaz",
    description: "Portfolio of Umer Ejaz, full-stack developer in Multan, Pakistan.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9fafd",
    theme_color: "#1463ff",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
