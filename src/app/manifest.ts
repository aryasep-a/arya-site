import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arya Septian Anggara",
    short_name: "Arya",
    description: "Operator Console — model systems, data engineering and web.",
    start_url: "/",
    display: "standalone",
    background_color: "#0E0E0C",
    theme_color: "#0E0E0C",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
