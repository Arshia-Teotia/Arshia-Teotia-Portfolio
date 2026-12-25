import { useState } from 'react';
import Reveal from '../components/Reveal';
import { T } from '../components/text';
import { experience, type EntryType } from '../data/experience';

const typeOrder: EntryType[] = [
  'Education',
  'Academic milestone',
  'Project',
  'Clubs',
  'Certification',
  'Awards',
  'Extracurricular',
];

export default function Journey() {
  const availableTypes = typeOrder.filter((t) =>
    experience.some((entry) => entry.type === t),
  );

  const [type, setType] = useState<EntryType>(
    availableTypes[0] ?? 'Education',
  );

  const filteredExperience = experience.filter(
    (entry) => entry.type === type,
  );

  return (
    <section
      id="journey"
      className="night record"
      aria-labelledby="journey-h"
    >
      <div className="wrap record-grid">
        <div className="record-head">
          <Reveal as="h2" className="title" variant="wipe">
            <span id="journey-h">Experience and achievements</span>
          </Reveal>

          <p className="sub">
            Education, leadership, projects and milestones
            that have shaped my journey so far.
          </p>

          <div className="tabs" role="group" aria-label="Filter entries">
            {availableTypes.map((t) => (
              <button
                key={t}
                aria-pressed={type === t}
                onClick={() => setType(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <ol className="record-list" key={type}>
          {filteredExperience.length > 0 ? (
            filteredExperience.map((entry, i) => (
              <li
                key={`${entry.type}-${entry.title}-${entry.when}`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span className="when">
                  <T>{entry.when}</T>
                </span>

                <div>
                  <h3><T>{entry.title}</T></h3>
                  <p><T>{entry.detail}</T></p>
                  <p className="kind">{entry.type}</p>
                </div>
              </li>
            ))
          ) : (
            <li className="empty">
              No entries available in this category yet.
            </li>
          )}
        </ol>
      </div>
    </section>
  );
}