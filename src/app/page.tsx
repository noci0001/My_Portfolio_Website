import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ProjectCard, Tags } from '@/components/project-card';
import { ContactLinks } from '@/components/site-shell';
import { community, education, experience, site, toolkit } from '@/content/portfolio';
import { additionalProjects, foundations, industrial, telemetry } from '@/content/projects';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <section className="hero wrap" aria-labelledby="name">
        <div className="hero-copy">
          <p className="eyebrow hero-role"><span aria-hidden="true" />{site.role}</p>
          <h1 id="name">{site.name}<span aria-hidden="true">.</span></h1>
          <p className="hero-lead">Building software.<br />Solving engineering problems.</p>
          <p className="hero-intro">
            I build asynchronous backend systems and develop software for industrial equipment.
            I like working from first principles and using experiments to see how a system behaves in practice.
          </p>
          <div className="hero-actions">
            <a className="button button-solid" href="#work">Explore my work</a>
            <ContactLinks />
          </div>
        </div>
        <figure className="portrait">
          <Image
            src="/work/samuel-nocita.webp"
            alt="Samuel Nocita standing on a tree-lined road"
            width={668}
            height={1002}
            sizes="(max-width: 680px) 90vw, (max-width: 980px) 34vw, 380px"
            preload
          />
          <figcaption><span className="location-mark" aria-hidden="true" />Based in {site.location}</figcaption>
        </figure>
      </section>

      <div className="domain-strip">
        <ul className="wrap" aria-label="Engineering domains">
          <li><a href="#toolkit">Backend &amp; data</a></li>
          <li><a href="#foundations">Systems programming</a></li>
          <li><Link href="/work/industrial-automation">Industrial automation</Link></li>
          <li><Link href="/work/industrial-automation#microwave-rd-and-validation">Applied R&amp;D</Link></li>
        </ul>
      </div>

      <section id="work" className="wrap section" aria-labelledby="work-heading">
        <div className="section-heading">
          <h2 id="work-heading">Selected work</h2>
          <p>Professional case studies and systems projects.</p>
        </div>
        <div className="featured-grid">
          <ProjectCard project={telemetry} featured />
          <ProjectCard project={industrial} featured />
        </div>
        <div className="project-grid">
          {additionalProjects.filter((project) => project.slug !== 'johnsons').map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <p className="text-link"><Link href="/work/johnsons">Additional freelance work · Johnsons restaurant website</Link></p>
      </section>

      <section id="experience" className="section section-tint" aria-labelledby="experience-heading">
        <div className="wrap split-section">
          <div className="section-heading">
            <h2 id="experience-heading">Experience</h2>
            <p>Engineering and software development across Italy, Germany, Norway and the Netherlands.</p>
          </div>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company}>
                <div className="job-header">
                  <p className="eyebrow">{job.company}</p>
                  <span className="job-period">{job.period}</span>
                </div>
                <h3>{job.title}</h3>
                <p className="job-location">{job.location}</p>
                {job.description && <p>{job.description}</p>}
                {job.project && <Link className="text-link" href={`/work/${job.project}`}>Related case study<span className="visually-hidden"> for {job.company}</span></Link>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="toolkit" className="wrap section" aria-labelledby="toolkit-heading">
        <div className="section-heading">
          <h2 id="toolkit-heading">Technical toolkit</h2>
          <p>Tools and techniques I’ve used in projects and professional work.</p>
        </div>
        <div className="toolkit-grid">
          {toolkit.map((domain) => (
            <article key={domain.title}>
              <h3>{domain.title}</h3>
              <p>{domain.description}</p>
              <Tags entries={domain.skills} />
              {domain.familiarity && <p>{domain.familiarity}</p>}
              <Link className="text-link" href={`/work/${domain.project}`}>View project example<span className="visually-hidden"> for {domain.title}</span></Link>
            </article>
          ))}
        </div>
        <p className="toolkit-note"><strong>AI-assisted development.</strong> I use ChatGPT, Codex and Claude to automate repetitive work and explore unfamiliar topics. I write code independently when needed and review and test AI-generated suggestions before relying on them.</p>
      </section>

      <section id="foundations" className="section section-tint" aria-labelledby="foundations-heading">
        <div className="wrap split-section">
          <div className="section-heading">
            <h2 id="foundations-heading">Computer science foundations</h2>
            <p>Project-based programming at 42 Wolfsburg.</p>
          </div>
          <ul className="archive-list">
            {foundations.map((entry) => {
              const href = entry.project ? `/work/${entry.project}` : entry.repository;

              return (
                <li key={entry.title}>
                  {href ? <Link href={href}>{entry.title}</Link> : <strong>{entry.title}</strong>}
                  <span>{entry.description}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="about" className="wrap section split-section" aria-labelledby="about-heading">
        <div className="section-heading"><h2 id="about-heading">About me</h2></div>
        <div className="about-copy">
          <p className="about-lead">
            I’m interested in what happens where software meets hardware: how a signal is captured,
            how a control system responds and how the software makes that behaviour observable.
          </p>
          <p>
            Studying and working across Europe taught me to approach unfamiliar problems with curiosity.
            I’m drawn to physics, electronics, software architecture, AI and performance optimisation.
            Outside engineering, I enjoy studying languages and learning about other cultures.
          </p>
          <h3>Education</h3>
          <ul className="about-list">
            {education.map((entry) => (
              <li key={entry.name}>
                <h4>{entry.name}</h4>
                <p className="job-location">{entry.period}</p>
                <p>{entry.description}</p>
              </li>
            ))}
          </ul>
          <h3>Languages</h3>
          <p>Italian is my native language. I work in English at near-native professional proficiency and hold the Cambridge CAE. I’ve studied French and Spanish and am continuing to learn German.</p>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="community-heading">
        <div className="wrap split-section">
          <div className="section-heading"><h2 id="community-heading">Community &amp; research</h2></div>
          <ul className="about-list community-list">
            {community.map((entry) => (
              <li key={entry.title}>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-heading">
        <div className="wrap contact-inner">
          <h2 id="contact-heading">Get in touch</h2>
          <div>
            <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
            <ContactLinks />
          </div>
        </div>
      </section>
    </>
  );
}
