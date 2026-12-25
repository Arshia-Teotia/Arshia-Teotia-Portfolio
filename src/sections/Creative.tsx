
import { useRef, useState, type CSSProperties } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Feather,
  Sparkles,
} from 'lucide-react';

import Reveal from '../components/Reveal';
import { GalleryArt } from '../components/Art';
import { T, plain } from '../components/text';

import { gallery } from '../data/creative';
import { profile } from '../data/profile';
import { reducedMotion } from '../hooks/env';
import { posts, formatDate } from '../data/blog';

const poem = [
  'Her table was round,',
  'And still the chairs curved inward, never out.',
  'She fit the shape, but never leaned in.',
  'Her voice touched the center,',
  'and faded somewhere near the rim.',
  '',
  'The chatter flowed like passing clouds.',
  'They tossed small tales from side to side.',
  'She spoke in gaps between the noise,',
  'Her words fell half a second slower,',
  'as if the rhythm skipped her turn.',
  '',
  'Her hands stayed near the edge of things,',
  'just out of reach when plans were made.',
  'She learned their path, but not the pace.',
  'The openings narrowed as she reached.',
  'The chairs kept shifting while she waited.',
  '',
  'And maybe no one noticed—',
  'maybe that’s how circles spin:',
  'smooth, unbothered, without a break.',
  '',
  'But her corner of the roundness',
  'never caught the feeling of being chosen.',
];

const visiblePosts = posts.filter(
  (post) => !post.title.toLowerCase().includes('first ai article')
);

const postHref = (slug: string) => `#post-${slug}`;

function createPetalStyle(index: number): CSSProperties {
  const duration = 15 + ((index * 7) % 13);
  const delay = -(((index * 17) % 100) / 100) * duration;

  return {
    left: `${(index * 47 + (index % 7) * 13) % 100}%`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
    '--drift-x': `${((index * 29) % 161) - 80}px`,
    '--sway-x': `${((index * 19) % 101) - 50}px`,
    '--spin-duration': `${3 + ((index * 11) % 6)}s`,
  } as CSSProperties;
}

export default function Creative() {
  const [open, setOpen] = useState(false);
  const track = useRef<HTMLUListElement>(null);

  const move = (direction: number) => {
    track.current?.scrollBy({
      left: direction * track.current.clientWidth * 0.7,
      behavior: reducedMotion() ? 'auto' : 'smooth',
    });
  };

  const featured = visiblePosts.find((post) => post.featured);
  const rest = visiblePosts.filter((post) => post !== featured);

  return (
    <section
      id="creative"
      className="paper creative"
      aria-labelledby="creative-h"
    >
      <div className="creative-atmosphere" aria-hidden="true">
        <div className="falling-leaves">
          {Array.from({ length: 55 }, (_, i) => (
            <span
              className={`falling-leaf petal-${i + 1}`}
              key={i}
              style={createPetalStyle(i)}
            />
          ))}
        </div>
      </div>

      <div className="wrap creative-content">
        <Reveal as="h2" className="title" variant="wipe">
          <span id="creative-h">Creative Corner</span>
        </Reveal>

        <blockquote className="starline">
          <Reveal as="p">“{profile.starLine}”</Reveal>
        </blockquote>

        <div className="writing-feature">
          <div className="book-column">
            <div className="book-kicker">
              <Sparkles size={15} />
              <span>A page from The Song of Unmaking</span>
            </div>

            <div className="book3d-stage">
              <button
                type="button"
                className={`book3d ${open ? 'is-open' : ''}`}
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-label={
                  open
                    ? 'Close Her Table Was Round'
                    : 'Open Her Table Was Round'
                }
              >
                <span className="book-pages">
                  <span className="page">
                    <span className="poem-title">
                      Her Table Was Round
                    </span>

                    <span className="poem-divider" />

                    <span className="poem-text">
                      {poem.map((line, index) => (
                        <span className="poem-line" key={index}>
                          {line || '\u00A0'}
                        </span>
                      ))}
                    </span>

                    <span className="poem-footer">
                      ARSHIA TEOTIA
                      <span>✳</span>
                      A POEM
                    </span>
                  </span>
                </span>

                <span className="cover">
                  <span className="cover-spine" aria-hidden="true" />
                  <span className="cover-front">
                    <img
                      className="cover-art-image"
                      src="/projects/song-of-unmaking.webp"
                      alt="The Song of Unmaking poetry collection cover"
                    />
                  </span>
                </span>
              </button>
            </div>

            <p className="book-hint">
              <Feather size={14} />
              {open
                ? 'The pages are yours to explore.'
                : 'Turn the cover. There are words waiting.'}
            </p>
          </div>

          <div className="writing-copy">
            <p className="kind">Poetry · Personal writing</p>

            <h3>Her Table Was Round</h3>

            <p className="writing-lead">
              Not every story announces itself. Some live in the pauses.
            </p>

            <p>
              A poem about being part of a big circle, yet somehow
              always feeling like its corner. The irony? A circle
              has no corners.
            </p>

            <div className="writing-details">
              <span>The Song of Unmaking</span>
              <span>Poetry collection</span>
              <span>01 featured poem</span>
            </div>

            <button
              type="button"
              className="btn book-toggle"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? 'Close the book' : 'Read the poem'}
              <span aria-hidden="true">
                {open ? '↗' : '↘'}
              </span>
            </button>
          </div>
        </div>

        <div className="gallery-head">
          <div>
            <p className="section-eyebrow">Collected curiosities</p>
            <h3 className="subtitle">The Gallery</h3>
          </div>

          <div className="gallery-controls">
            <button
              type="button"
              className="round"
              onClick={() => move(-1)}
              aria-label="Previous pieces"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="round"
              onClick={() => move(1)}
              aria-label="Next pieces"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <ul
        className="gallery"
        ref={track}
        tabIndex={0}
        aria-label="Creative gallery"
      >
        {gallery.map((item, index) => (
          <li
            key={item.title}
            className={`piece s${index % 3}`}
            tabIndex={0}
          >
            <div className="frame">
              {item.image ? (
                <img
                  src={item.image}
                  alt={plain(item.title)}
                  loading="lazy"
                />
              ) : (
                <GalleryArt n={item.art} />
              )}

              <p className="note">
                <T>{item.note}</T>
              </p>
            </div>

            <h4>
              <T>{item.title}</T>
            </h4>

            <p>{item.kind}</p>
          </li>
        ))}
      </ul>

      <div className="wrap creative-writing-list">
        <div className="articles-heading">
          <div>
            <p className="section-eyebrow">
              Notes from the making
            </p>

            <Reveal as="h3" className="subtitle" variant="wipe">
              Words, thoughts & ideas
            </Reveal>

            <p className="sub">
              The experiments, discoveries and little victories
              behind the things I build.
            </p>
          </div>

          <span className="articles-stamp">
            THE NOTEBOOK
            <br />
            VOL. 01
          </span>
        </div>

        {featured && (
          <Reveal>
            <a
              className="featured"
              href={postHref(featured.slug)}
              data-cursor="Read"
            >
              <div className="featured-art">
                <span className="portfolio-art-mark">✳</span>
                <span className="portfolio-art-label">
                  A closer look at the making
                </span>
              </div>

              <div className="featured-copy">
                <p className="kind">
                  Featured story <span>✳</span>
                </p>

                <h3>
                  <T>{featured.title}</T>
                </h3>

                <p>
                  <T>{featured.summary}</T>
                </p>

                <p className="meta">
                  <span>{featured.category}</span>
                  <span>
                    <T>{formatDate(featured.date)}</T>
                  </span>
                  <span>{featured.minutes} min read</span>
                </p>

                <span className="read-link">
                  Explore the story <span>↗</span>
                </span>
              </div>
            </a>
          </Reveal>
        )}

        {rest.length > 0 && (
          <>
            <div className="article-list-heading">
              <span>More from the notebook</span>
              <span>
                {String(rest.length).padStart(2, '0')} STORIES
              </span>
            </div>

            <ul className="post-list">
              {rest.map((post, index) => (
                <li key={post.slug}>
                  <a href={postHref(post.slug)}>
                    <span className="post-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="post-main">
                      <h3>
                        <T>{post.title}</T>
                      </h3>

                      <p>
                        <T>{post.summary}</T>
                      </p>
                    </div>

                    <div className="post-meta">
                      <span>{post.category}</span>
                      <span>
                        <T>{formatDate(post.date)}</T>
                      </span>
                      <span>{post.minutes} min read</span>
                      <span className="post-arrow">↗</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
