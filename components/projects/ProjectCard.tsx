import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { projectStageLabel } from "@/lib/projects";
import type { Project, ProjectCategoryOption } from "@/types/portfolio";
import styles from "./ProjectCard.module.css";

export function ProjectCard({ project, categories }: { project: Project; categories: readonly ProjectCategoryOption[] }) {
  const category = categories.find(item => item.id === project.category);
  const stage = projectStageLabel(project);
  const linkLabel = project.href?.startsWith("/") ? "Read case study" : "View project";

  return <article className={styles.card} aria-labelledby={`project-${project.slug}`}>
    <div className={styles.meta}>
      <Badge tone="accent">{project.domain ?? category?.label ?? "Digital product"}</Badge>
      <span className={styles.status}>{stage}{project.period && <span className={styles.period}>{project.period}</span>}</span>
    </div>
    <h3 id={`project-${project.slug}`}>{project.name}</h3>
    <p className={styles.summary}>{project.summary}</p>
    {(project.problem || project.contribution || project.outcome || project.role) && <dl className={styles.details}>
      {project.problem && <div><dt>Challenge</dt><dd>{project.problem}</dd></div>}
      {project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}
      {project.contribution && <div><dt>Contribution</dt><dd>{project.contribution}</dd></div>}
      {project.outcome && <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>}
    </dl>}
    <div className={styles.cardFooter}>
      {project.technologies.length > 0 && <ul className={styles.technologies} aria-label={`${project.name} technologies`}>
        {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
      </ul>}
      {project.href && <Link className={styles.projectLink} href={project.href} aria-label={`${linkLabel} for ${project.name}`}>{linkLabel} <ArrowUpRight size={16} aria-hidden="true" /></Link>}
      {project.liveUrl && <a className={styles.projectLink} href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View the live ${project.name} application`}>View live application <ArrowUpRight size={16} aria-hidden="true" /></a>}
    </div>
  </article>;
}
