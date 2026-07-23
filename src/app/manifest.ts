import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "开工派",
    short_name: "开工派",
    description: "企业 AI 落地与 FDE 工程师驻场共创",
    start_url: "/",
    display: "standalone",
    background_color: "#F7EFDD",
    theme_color: "#C5271D",
  };
}
