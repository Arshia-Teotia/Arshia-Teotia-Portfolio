import { Fragment } from 'react';

/** Renders [[placeholder]] spans so missing content is obvious and easy to find. */
export function T({ children }: { children: string }) {
  return <>{children.split(/(\[\[.*?\]\])/g).map((part, i) =>
    part.startsWith('[[')
      ? <span className="ph" key={i} title="Placeholder to replace">{part.slice(2, -2)}</span>
      : <Fragment key={i}>{part}</Fragment>)}</>;
}

export const plain = (s: string) => s.replace(/\[\[|\]\]/g, '');

/** Letter-by-letter reveal. Screen readers get the whole string. */
export function SplitText({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) {
  let n = 0;
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <Fragment key={w}>
            <span className="split-word">
              {[...word].map((ch) => (
                <span className="split-char" key={n} style={{ animationDelay: `${delay + n++ * 45}ms` }}><span>{ch}</span></span>
              ))}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
