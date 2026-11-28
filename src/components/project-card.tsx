import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/content/projects';

export function Tags({ entries }: { entries: readonly string[] }) {
  return <ul className="tags">{entries.map((entry) => <li key={entry}>{entry}</li>)}</ul>;
}

export function ProjectArt({ image, featured = false }: { image: NonNullable<Project['image']>; featured?: boolean }) {
  return (
    <figure className="project-art">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={featured ? '(max-width: 700px) 94vw, (max-width: 1232px) 46vw, 568px' : '(max-width: 700px) 94vw, (max-width: 960px) 90vw, 896px'}
      />
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={featured ? 'project-card featured-card' : 'project-card'}>
      <div className="project-copy">
        <p className="eyebrow">{project.domain}</p>
        <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
        <p className="project-context">{project.context}</p>
        <p className="project-summary">{project.summary}</p>
        <Tags entries={project.stack} />
      </div>
      {featured && project.image && <ProjectArt image={project.image} featured />}
    </article>
  );
}
