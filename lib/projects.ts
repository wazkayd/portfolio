import type { Project, ProjectCategory, ProjectStatus } from "@/types/portfolio";

export const projectStatusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  planned: "Planned",
  "pre-launch": "Pre-launch",
};

export function projectStageLabel(project: Pick<Project, "status" | "stage">) {
  return project.stage ?? projectStatusLabels[project.status];
}

export function filterProjects(projects: readonly Project[], category: ProjectCategory | "all"): readonly Project[] {
  return category === "all" ? projects : projects.filter(project => project.category === category);
}
