import { caseStudies } from "@/data/case-studies";
import { projects } from "@/data/portfolio";
import type { CaseStudy, Project } from "@/types/portfolio";

export type PublishedCaseStudy = {
  project: Project;
  study: CaseStudy;
  related: Project[];
};

export function getPublishedCaseStudy(slug: string): PublishedCaseStudy | undefined {
  const project = projects.find(item => item.slug === slug);
  const study = caseStudies.find(item => item.slug === slug);
  if (!project || !study) return undefined;

  return {
    project,
    study,
    related: projects.filter(item => item.slug !== slug && item.href),
  };
}

export function publishedCaseStudySlugs() {
  return projects
    .filter(project => caseStudies.some(study => study.slug === project.slug))
    .map(project => project.slug);
}
