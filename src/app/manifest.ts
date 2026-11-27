import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Umer Ejaz, Next.js & MERN Developer",
    short_name: "Umer Ejaz",
    description: "Portfolio of Umer Ejaz, full-stack developer in Multan, Pakistan.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1463ff",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
