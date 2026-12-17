import type { MetadataRoute } from "next";
import { site } from "@/shared/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0710",
    theme_color: "#ff5a3c",
  };
}
