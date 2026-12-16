import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/projects/CaseStudyView";
import { getPublishedCaseStudy, publishedCaseStudySlugs } from "@/lib/case-studies";
import { createPageMetadata } from "@/lib/seo";

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedCaseStudySlugs().map(slug => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const published = getPublishedCaseStudy(slug);
  if (!published) return {};
  return createPageMetadata(published.project.name, published.study.description, `/projects/${slug}`);
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const published = getPublishedCaseStudy(slug);
  if (!published) notFound();
  return <CaseStudyView {...published} />;
}
