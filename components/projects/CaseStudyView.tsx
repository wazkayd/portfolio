import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Text";
import type { PublishedCaseStudy } from "@/lib/case-studies";
import { projectStageLabel } from "@/lib/projects";
import type { CaseStudySection } from "@/types/portfolio";
import styles from "./CaseStudyView.module.css";

export function CaseStudyView({ project, study, related }: PublishedCaseStudy) {
  const stage = projectStageLabel(project);

  return <>
    <Section className={styles.hero} aria-labelledby="case-study-title">
      <Container>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/projects">Projects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>
        <div className={styles.heroGrid}>
          <div className={styles.intro}>
            {project.domain && <Eyebrow>{project.domain}</Eyebrow>}
            <h1 id="case-study-title">{project.name}<span>.</span></h1>
            <p className={styles.lede}>{study.lede}</p>
            <dl className={styles.meta}>
              {project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}
              {project.period && <div><dt>Period</dt><dd>{project.period}</dd></div>}
              <div><dt>Stage</dt><dd>{stage}</dd></div>
            </dl>
            {study.notice && <p className={styles.notice}>{study.notice}</p>}
            {project.liveUrl && <p className={styles.live}><a className={styles.textLink} href={project.liveUrl} target="_blank" rel="noopener noreferrer">View live application <ArrowRight size={16} aria-hidden="true" /></a></p>}
          </div>
          <ProjectArtwork project={project} />
        </div>
      </Container>
    </Section>

    <Section className={styles.story} aria-label="Project details">
      <Container>
        {study.sections.map(section => <Reveal key={section.id} className={styles.reveal}><StudyBlock section={section} /></Reveal>)}
      </Container>
    </Section>

    <Section className={styles.stack} aria-labelledby="technology-stack">
      <Container>
        <Eyebrow>Technology</Eyebrow>
        <h2 id="technology-stack">Technology stack</h2>
        <ul className={styles.technologies} aria-label={`${project.name} technologies`}>
          {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        {study.stackNote && <p className={styles.stackNote}>{study.stackNote}</p>}
      </Container>
    </Section>

    {related.length > 0 && <Section className={styles.related} aria-labelledby="other-projects">
      <Container>
        <header className={styles.relatedHeader}>
          <div><Eyebrow>Continue</Eyebrow><h2 id="other-projects">Other projects</h2></div>
          <Link className={styles.textLink} href="/projects">All projects <ArrowRight size={16} aria-hidden="true" /></Link>
        </header>
        <div className={styles.relatedGrid}>
          {related.map(item => <Link key={item.slug} className={styles.relatedLink} href={item.href ?? `/projects/${item.slug}`}>
            {item.domain && <span>{item.domain}</span>}
            <strong>{item.name}</strong>
            <span>{projectStageLabel(item)}{item.period ? ` · ${item.period}` : ""}</span>
          </Link>)}
        </div>
      </Container>
    </Section>}
  </>;
}

function StudyBlock({ section }: { section: CaseStudySection }) {
  return <article className={styles.block} aria-labelledby={section.id}>
    <h2 id={section.id}>{section.title}</h2>
    <div className={styles.body}>
      {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {section.callout && <aside className={styles.callout} aria-label={section.callout.label}>
        <h3>{section.callout.label}</h3>
        <dl>
          {section.callout.items.map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.detail}</dd></div>)}
        </dl>
        <p>{section.callout.note}</p>
      </aside>}
      {section.panels && <div className={styles.panels}>
        {section.panels.map(panel => {
          const panelId = `${section.id}-${panel.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
          return <article className={styles.panel} key={panel.title} aria-labelledby={panelId}>
          {panel.label && <p className={styles.panelLabel}>{panel.label}</p>}
          <h3 id={panelId}>{panel.title}</h3>
          {panel.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {panel.points && <ul className={styles.points}>{panel.points.map(point => <li key={point}>{point}</li>)}</ul>}
        </article>;
        })}
      </div>}
      {section.points && <ul className={styles.points}>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
    </div>
  </article>;
}
