import Image from "next/image";
import type { Project } from "@/types/portfolio";
import styles from "./ProjectArtwork.module.css";

export function ProjectArtwork({ project }: { project: Project }) {
  const caption = project.image?.caption ?? (project.image ? undefined : "Artwork, not a product screenshot.");

  return <figure className={styles.frame}>
    <div className={styles.media}>
      {project.image ? <Image className={styles.image} src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 52rem) 100vw, 32rem" /> : <ProjectMark slug={project.slug} />}
    </div>
    {caption ? <figcaption>{caption}</figcaption> : null}
  </figure>;
}

function ProjectMark({ slug }: { slug: string }) {
  if (slug === "commercehub") return <CommerceHubMark />;
  if (slug === "wyre-energy-management-system") return <WyreMark />;
  if (slug === "imperium-by-sterling-bank") return <ImperiumMark />;
  if (slug === "loan-management-platform") return <LoanMark />;
  if (slug === "barberlink") return <BarberLinkMark />;
  return <FallbackMark />;
}

function CommerceHubMark() {
  return <svg className={styles.mark} viewBox="0 0 280 200" fill="none" aria-hidden="true">
    <path d="M78 70h124l-10 78H88L78 70Z" stroke="currentColor" strokeWidth="1.25" />
    <path d="M104 70V58a36 36 0 0 1 72 0v12" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="140" cy="112" r="8" fill="var(--color-accent)" />
    <path d="M96 148h88" stroke="currentColor" strokeWidth="1.25" opacity=".55" />
  </svg>;
}

function WyreMark() {
  return <svg className={styles.mark} viewBox="0 0 280 200" fill="none" aria-hidden="true">
    <path d="M44 156H236M78 78H202M140 34V156M78 78 44 156M202 78l34 78" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="140" cy="34" r="7" fill="var(--color-accent)" />
    <circle cx="78" cy="78" r="5.5" fill="currentColor" />
    <circle cx="140" cy="78" r="5.5" fill="currentColor" />
    <circle cx="202" cy="78" r="5.5" fill="currentColor" />
    <circle cx="44" cy="156" r="5.5" fill="currentColor" />
    <circle cx="140" cy="156" r="6" fill="var(--color-accent)" />
    <circle cx="236" cy="156" r="5.5" fill="currentColor" />
  </svg>;
}

function ImperiumMark() {
  return <svg className={styles.mark} viewBox="0 0 280 200" fill="none" aria-hidden="true">
    <path d="M36 158a104 104 0 0 1 208 0" stroke="currentColor" strokeWidth="1.25" />
    <path d="M68 158a72 72 0 0 1 144 0" stroke="currentColor" strokeWidth="1.25" opacity=".55" />
    <path d="M102 158a38 38 0 0 1 76 0" stroke="var(--color-accent)" strokeWidth="1.6" />
    <circle cx="140" cy="52" r="8" fill="var(--color-accent)" />
    <path d="M140 72v36" stroke="currentColor" strokeWidth="1.25" />
  </svg>;
}

function LoanMark() {
  return <svg className={styles.mark} viewBox="0 0 280 200" fill="none" aria-hidden="true">
    <path d="M84 56H228M84 100H196M84 144H168" stroke="currentColor" strokeWidth="1.5" />
    <rect x="48" y="44" width="22" height="22" rx="5" fill="var(--color-accent)" />
    <rect x="48" y="88" width="22" height="22" rx="5" fill="currentColor" />
    <rect x="48" y="132" width="22" height="22" rx="5" fill="currentColor" />
  </svg>;
}

function BarberLinkMark() {
  return <svg className={styles.mark} viewBox="0 0 280 200" fill="none" aria-hidden="true">
    <rect x="78" y="42" width="124" height="116" rx="12" stroke="currentColor" strokeWidth="1.25" />
    <path d="M78 78h124" stroke="currentColor" strokeWidth="1.25" />
    <path d="M112 42v20M168 42v20" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="118" cy="112" r="6" fill="currentColor" />
    <circle cx="150" cy="112" r="6" fill="var(--color-accent)" />
    <circle cx="182" cy="112" r="6" fill="currentColor" />
    <path d="M104 142h72" stroke="currentColor" strokeWidth="1.25" opacity=".55" />
  </svg>;
}

function FallbackMark() {
  return <svg className={styles.mark} viewBox="0 0 280 200" fill="none" aria-hidden="true">
    <circle cx="140" cy="100" r="46" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="140" cy="100" r="8" fill="var(--color-accent)" />
  </svg>;
}
