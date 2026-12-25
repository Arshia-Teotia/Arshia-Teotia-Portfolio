
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import { T } from '../components/text';
import { pulse, stories } from '../data/pulse';
import { pulseLinks } from '../data/socialLinks';

const Ticker = () => (
  <div className="ticker" aria-hidden="true">
    <div>
      {[0, 1].map((k) => (
        <span key={k}>
          {pulse.categories.map((category) => (
            <b key={category}>{category}</b>
          ))}
        </span>
      ))}
    </div>
  </div>
);

type StoryMediaProps = {
  story: (typeof stories)[number];
  index: number;
  showCategory?: boolean;
};

const StoryMedia = ({
  story,
  index,
  showCategory = true,
}: StoryMediaProps) => (
  <div className="pulse-story-media">
    <div className={`story-img v${index % 4}`}>
      {story.image ? (
        <img
          src={story.image}
          alt={story.imageAlt || story.title}
          loading="lazy"
        />
      ) : (
        <div className="story-image-placeholder">
          <span>Image to be added</span>
        </div>
      )}
    </div>

    {showCategory && (
      <span className="pulse-category">{story.category}</span>
    )}
  </div>
);

type StoryContentProps = {
  story: (typeof stories)[number];
  showCategory?: boolean;
};

const StoryContent = ({
  story,
  showCategory = false,
}: StoryContentProps) => (
  <div className="pulse-story-content">
    {showCategory && (
      <span className="pulse-category">{story.category}</span>
    )}

    <h3><T>{story.title}</T></h3>
    <p><T>{story.dek}</T></p>
  </div>
);

export default function Pulse() {
  const [paused, setPaused] = useState(false);

  const linkedIn = pulseLinks.find(
    (link) => link.label === 'IndiaAI Pulse on LinkedIn'
  );

  const otherLinks = pulseLinks.filter(
    (link) => link !== linkedIn && link.url
  );

  const industryStory = stories[0];
  const applicationStory = stories[1];
  const innovationStory = stories[2];
  const ecosystemStory = stories[3];
  const researchStory = stories[4];

  return (
    <section
      id="pulse"
      className="pulse"
      aria-labelledby="pulse-h"
    >
      <div className={`ticker-row ${paused ? 'is-paused' : ''}`}>
        <Ticker />

        <button
          type="button"
          onClick={() => setPaused((previous) => !previous)}
          aria-pressed={paused}
        >
          {paused ? 'Play' : 'Pause'}
          <span className="sr-only"> ticker</span>
        </button>
      </div>

      <div className="pulse-grid-bg" aria-hidden="true" />

      <div className="wrap">
        <div className="masthead">
          <div className="logo-slot">
            <img
              className="pulse-logo"
              src="/indiaai-pulse-logo.webp"
              alt="IndiaAI Pulse logo"
            />
          </div>

          <Reveal
            as="h2"
            className="pulse-title"
            variant="wipe"
          >
            <span id="pulse-h">
              IndiaAI <em>Pulse</em>
            </span>
          </Reveal>
        </div>

        <div className="pulse-intro">
          <Reveal as="p" className="standfirst">
            {pulse.intro}
          </Reveal>

          <dl>
            <div>
              <dt>Mission</dt>
              <dd><T>{pulse.mission}</T></dd>
            </div>

            <div>
              <dt>Vision</dt>
              <dd><T>{pulse.vision}</T></dd>
            </div>
          </dl>
        </div>

        <div className="pulse-editorial">
          {industryStory && applicationStory && (
            <div className="pulse-feature-grid">
              <article className="pulse-feature pulse-feature-main">
                <StoryMedia story={industryStory} index={0} />
                <StoryContent story={industryStory} />
              </article>

              <article className="pulse-feature pulse-feature-side">
                <StoryMedia story={applicationStory} index={1} />
                <StoryContent story={applicationStory} />
              </article>
            </div>
          )}

          {innovationStory && (
            <article className="pulse-horizontal pulse-innovation">
              <StoryContent
                story={innovationStory}
                showCategory
              />
              <StoryMedia
                story={innovationStory}
                index={2}
                showCategory={false}
              />
            </article>
          )}

          {ecosystemStory && (
            <article className="pulse-horizontal pulse-ecosystem">
              <StoryMedia
                story={ecosystemStory}
                index={3}
                showCategory={false}
              />
              <StoryContent
                story={ecosystemStory}
                showCategory
              />
            </article>
          )}

          {researchStory && (
            <article className="pulse-horizontal pulse-research">
              <StoryContent
                story={researchStory}
                showCategory
              />
              <StoryMedia
                story={researchStory}
                index={4}
                showCategory={false}
              />
            </article>
          )}
        </div>

        <div className="pulse-foot">
          {linkedIn?.url ? (
            <a
              className="btn btn-pulse"
              data-magnetic
              href={linkedIn.url}
              target="_blank"
              rel="noreferrer"
            >
              Follow IndiaAI Pulse
              <ArrowUpRight size={18} />
            </a>
          ) : (
            <button
              className="btn btn-pulse"
              disabled
              type="button"
            >
              Follow IndiaAI Pulse
            </button>
          )}

          {otherLinks.length > 0 && (
            <ul>
              {otherLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
