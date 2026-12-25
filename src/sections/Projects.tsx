import { ProjectArt } from '../components/Art';
import { useState } from 'react';
import { ExternalLink, Code2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { T, plain } from '../components/text';
import { categories, projects, type Project } from '../data/projects';

function Card({ p, index }: { p: Project; index: number }) {
  const [open, setOpen] = useState(false);

  const supportsGithub = p.category === 'Websites';
  const isIndiaAIPulse = p.id === 'indiaai-pulse';

  const toggleDetails = () => setOpen((current) => !current);

  return (
    <article
      className="project"
      data-theme={p.theme}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div
        className="project-art"
        style={{ aspectRatio: '5 / 3' }}
      >
        {p.image ? (
          <img
            src={p.image}
            alt={`${plain(p.title)} preview`}
            loading="lazy"
            style={{
              objectFit: 'contain',
              background: 'var(--ink)',
            }}
          />
        ) : (
          <ProjectArt kind={p.art} />
        )}
      </div>

      <div className="project-body">
        <div className="project-heading">
          <h3><T>{p.title}</T></h3>
        </div>

        <p className="meta">
          <span>{p.category}</span>
          <span><T>{p.status}</T></span>
        </p>

        <p className="project-summary">{p.summary}</p>

        <ul className="tech" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t}><T>{t}</T></li>
          ))}
        </ul>

        <div
          className={`collapse ${open ? 'is-open' : ''}`}
          id={`d-${p.id}`}
          inert={!open}
        >
          <div>
            <p className="details"><T>{p.details}</T></p>
          </div>
        </div>

        <div className="project-actions">
          <button
            type="button"
            className="btn btn-small btn-solid"
            data-magnetic
            aria-label={
              open
                ? `Close details for ${plain(p.title)}`
                : `Explore ${plain(p.title)}`
            }
            aria-expanded={open}
            aria-controls={`d-${p.id}`}
            onClick={toggleDetails}
          >
            {open ? 'Close details' : 'Explore project'}
          </button>

          {supportsGithub && p.github && (
            <a
              className="link"
              href={p.github}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={16} aria-hidden="true" />
              GitHub
            </a>
          )}

          {p.demo && (
            <a
              className="link"
              href={p.demo}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} aria-hidden="true" />
              {isIndiaAIPulse ? 'View on LinkedIn' : 'Live demo'}
            </a>
          )}

          {p.external && (
            <a
              className="link"
              href={p.external}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} aria-hidden="true" />
              {p.externalLabel || 'Visit project'}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const list = projects.filter(
    (p) => filter === 'All' || p.category === filter
  );

  return (
    <section
      id="projects"
      className="paper projects"
      aria-labelledby="projects-h"
    >
      <div className="wrap">
        <Reveal as="h2" className="title" variant="wipe">
          <span id="projects-h">Selected work & experiments</span>
        </Reveal>

        <p className="sub">
          Software, circuits, independent initiatives, and creative work, with room for what comes next.
        </p>

        <div className="tabs" role="group" aria-label="Filter projects">
          {['All', ...categories].map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="project-list" key={filter}>
          {list.map((p, i) => (
            <Card key={p.id} p={p} index={i} />
          ))}

          {!list.length && (
            <p className="empty">
              No {filter.toLowerCase()} projects listed yet. Add one in{' '}
              <code>src/data/projects.ts</code> and it will appear here.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
