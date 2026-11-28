import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectArt, Tags } from '@/components/project-card';
import { site } from '@/content/portfolio';
import { projects } from '@/content/projects';

type Props = PageProps<'/work/[slug]'>;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};

  const path = `/work/${slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title: project.title,
      description: project.summary,
      siteName: site.name,
      locale: 'en_GB',
      url: path,
      ...(project.image && {
        images: [{
          url: project.image.src,
          alt: project.image.alt,
          width: project.image.width,
          height: project.image.height,
        }],
      }),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return (
    <article className="wrap case-study">
      <Link className="text-link back-link" href="/#work">All selected work</Link>
      <header className="case-header">
        <p className="eyebrow">{project.domain}</p>
        <h1>{project.title}</h1>
        <p className="project-context">{project.context}</p>
        <p className="case-summary">{project.summary}</p>
        <Tags entries={project.stack} />
        {project.repository && <a className="button button-outline" href={project.repository}>View GitHub repository</a>}
      </header>
      {project.image && <ProjectArt image={project.image} />}
      <div className="case-body">
        {project.sections.map((section) => (
          <section id={section.id} key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
      <Link href="/#work" className="text-link">Back to selected work</Link>
    </article>
  );
}
