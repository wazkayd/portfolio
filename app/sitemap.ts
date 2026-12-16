import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { siteOrigin } from "@/lib/seo";

export const dynamic = "force-dynamic";

const routes = ["/", "/projects", "/capabilities", "/services", "/experience", "/about", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin || process.env.VERCEL_ENV === "preview") return [];

  const caseStudyRoutes = projects.flatMap(project => project.href?.startsWith("/") ? [project.href] : []);

  return [...routes, ...caseStudyRoutes].map((route, index) => ({
    url: new URL(route, siteOrigin).toString(),
    changeFrequency: "monthly",
    priority: index === 0 ? 1 : route.startsWith("/projects/") ? 0.6 : 0.7,
  }));
}
