
import { useState } from 'react';
import Reveal from '../components/Reveal';
import { skillGroups } from '../data/skills';

type Constellation = {
  name: string;
  points: number[][];
  edges: [number, number][];
};

const constellations: Record<string, Constellation> = {
  programming: {
    name: 'Orion',
    points: [
      [14, 22], [78, 18], [38, 48], [59, 48], [25, 82],
    ],
    edges: [
      [0, 2], [2, 3], [3, 1], [2, 4], [3, 4],
    ],
  },

  web: {
    name: 'Cassiopeia',
    points: [
      [10, 30], [25, 68], [43, 28], [63, 70],
      [83, 25], [34, 88], [72, 12], [93, 82],
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4],
      [1, 5], [2, 6], [3, 7],
    ],
  },

  tools: {
    name: 'Ursa Major',
    points: [
      [13, 27], [34, 15], [55, 25],
      [75, 44], [70, 70], [42, 78],
    ],
    edges: [
      [0, 1], [1, 2], [2, 3],
      [3, 4], [4, 5], [5, 2],
    ],
  },

  ai: {
    name: 'Cygnus',
    points: [
      [50, 8], [50, 35], [50, 63],
      [50, 92], [19, 47], [81, 47],
    ],
    edges: [
      [0, 1], [1, 2], [2, 3],
      [4, 1], [1, 5],
    ],
  },

  creative: {
    name: 'Lyra',
    points: [
      [50, 9], [25, 40], [42, 75],
      [70, 75], [86, 43],
    ],
    edges: [
      [0, 1], [1, 2], [2, 3],
      [3, 4], [4, 0],
    ],
  },
};

export default function Skills() {
  const [tab, setTab] = useState(0);
  const [sel, setSel] = useState(0);

  const group = skillGroups[tab] ?? skillGroups[0];

  if (!group) return null;

  const constellation =
    constellations[group.id] ?? constellations.programming;

  const points = constellation.points.slice(0, group.skills.length);

  const mobilePoints = points.map(([x, y]) => [
    20 + x * 0.6,
    6 + y * 0.88,
  ]);

  const current = group.skills[sel] ?? group.skills[0];

  const lines = (pts: number[][], cls: string) => (
    <svg
      className={cls}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {constellation.edges
        .filter(([start, end]) => start < pts.length && end < pts.length)
        .map(([start, end], i) => (
          <line
            key={`${start}-${end}`}
            x1={pts[start][0]}
            y1={pts[start][1]}
            x2={pts[end][0]}
            y2={pts[end][1]}
            pathLength={1}
            style={{ animationDelay: `${i * 130}ms` }}
          />
        ))}
    </svg>
  );

  return (
    <section
      id="skills"
      className="night skills"
      aria-labelledby="skills-h"
    >
      <div className="wrap">
        <Reveal as="h2" className="title" variant="wipe">
          <span id="skills-h">A Constellation of Capabilities</span>
        </Reveal>

        <p className="sub">
          The tools, technologies and ideas shaping what I can build.
          Choose a field, then explore a star.
        </p>

        <div className="tabs" role="group" aria-label="Skill categories">
          {skillGroups.map((g, i) => (
            <button
              key={g.id}
              aria-pressed={i === tab}
              onClick={() => {
                setTab(i);
                setSel(0);
              }}
            >
              {g.label}
            </button>
          ))}
        </div>

        <Reveal className="sky">
          <div className="constellation-stage" key={group.id}>
            <div className="constellation-label">
              <span>CONSTELLATION</span>
              <strong>{constellation.name}</strong>
              <span className="constellation-star" aria-hidden="true">✦</span>
            </div>

            <div className="chart">
              {lines(points, 'lines lines-wide')}
              {lines(mobilePoints, 'lines lines-narrow')}

              {group.skills.map((s, i) => (
                <button
                  key={s.name}
                  className="star"
                  aria-pressed={i === sel}
                  style={{
                    '--x': `${points[i][0]}%`,
                    '--y': `${points[i][1]}%`,
                    '--mx': `${mobilePoints[i][0]}%`,
                    '--my': `${mobilePoints[i][1]}%`,
                    animationDelay: `${i * 110}ms`,
                  } as React.CSSProperties}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setSel(i);
                  }}
                  onFocus={() => setSel(i)}
                  onClick={() => setSel(i)}
                >
                  <i aria-hidden="true" />
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </div>

          {current && (
            <div className="readout" aria-live="polite">
              <p className="readout-name">
                {current.name}
                {current.level && <em>{current.level}</em>}
              </p>

              <p>{current.note}</p>
              <p className="readout-group">{group.summary}</p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
