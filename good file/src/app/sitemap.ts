import type { MetadataRoute } from "next";
import { company } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["", "/about", "/services", "/projects", "/enquiry"].map((p) => ({
    url: `${company.url}${p}`, lastModified: now, changeFrequency: "monthly", priority: p === "" ? 1 : 0.8,
  }));
}
