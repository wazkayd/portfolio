export type ProjectStatus = "completed" | "in-progress" | "planned" | "pre-launch";
export type ProjectCategory = "saas" | "enterprise" | "dashboard" | "e-commerce" | "web-platform";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Card label for engagement stage. Falls back to the status label. */
  stage?: string;
  domain?: string;
  period?: string;
  role?: string;
  problem?: string;
  contribution?: string;
  outcome?: string;
  technologies: string[];
  href?: string;
  /** Public deployment of the project, when one is available. */
  liveUrl?: string;
  featured: boolean;
  /** Set this to replace the neutral case-study artwork with a brand-safe asset. */
  image?: ProjectImage;
};

export type CaseStudyPanel = {
  title: string;
  label?: string;
  paragraphs?: readonly string[];
  points?: readonly string[];
};

export type CaseStudyCallout = {
  label: string;
  items: readonly { term: string; detail: string }[];
  note: string;
};

export type CaseStudySection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  callout?: CaseStudyCallout;
  panels?: readonly CaseStudyPanel[];
  points?: readonly string[];
};

export type CaseStudy = {
  slug: string;
  description: string;
  lede: string;
  notice?: string;
  stackNote?: string;
  sections: readonly CaseStudySection[];
};

export type ProjectCategoryOption = { id: ProjectCategory; label: string; description: string };

export type ExperienceHighlight = {
  organization: string;
  role: string;
  period?: string;
  summary: string;
  href?: string;
  linkLabel?: string;
};

export type Service = {
  title: string;
  description: string;
  goodFit: string;
  workIncludes: readonly string[];
};

export type Capability = {
  title: string;
  description: string;
  focusAreas: readonly string[];
};
