
import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';
import { ArrowLeft } from 'lucide-react';

import { T } from './text';
import { formatDate, type Post } from '../data/blog';

interface ArticleProps {
  post: Post;
  onBack: () => void;
}

function createPetalStyle(index: number): CSSProperties {
  const random = (seed: number) => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  const duration = 14 + random(index + 10) * 14;
  const delay = -random(index + 20) * duration;

  return {
    left: `${random(index + 30) * 98}%`,
    top: `${random(index + 40) * 98}%`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
    '--drift-x': `${random(index + 50) * 180 - 90}px`,
    '--sway-x': `${random(index + 60) * 140 - 70}px`,
  } as CSSProperties;
}

function inline(text: string): ReactNode[] {
  const pattern = /(\*\*.*?\*\*|\*.*?\*|`.*?`|\[.*?\]\(.*?\))/g;

  return text.split(pattern).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }

    const link = part.match(/^\[(.*?)\]\((.*?)\)$/);

    if (link) {
      const external = link[2].startsWith('http');

      return (
        <a
          key={index}
          href={link[2]}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
        >
          {link[1]}
        </a>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

function markdown(source: string): ReactNode[] {
  const lines = source.split('\n');
  const elements: ReactNode[] = [];

  let paragraph: string[] = [];
  let list: string[] = [];
  let numberedList: string[] = [];
  let codeLines: string[] = [];
  let inCode = false;

  const flushParagraph = () => {
    if (!paragraph.length) return;

    elements.push(
      <p key={`p-${elements.length}`}>
        {inline(paragraph.join(' '))}
      </p>
    );

    paragraph = [];
  };

  const flushList = () => {
    if (!list.length) return;

    elements.push(
      <ul key={`ul-${elements.length}`}>
        {list.map((item, index) => (
          <li key={index}>{inline(item)}</li>
        ))}
      </ul>
    );

    list = [];
  };

  const flushNumberedList = () => {
    if (!numberedList.length) return;

    elements.push(
      <ol key={`ol-${elements.length}`}>
        {numberedList.map((item, index) => (
          <li key={index}>{inline(item)}</li>
        ))}
      </ol>
    );

    numberedList = [];
  };

  const flushAll = () => {
    flushParagraph();
    flushList();
    flushNumberedList();
  };

  lines.forEach((line) => {
    if (line.startsWith('```')) {
      flushAll();

      if (inCode) {
        elements.push(
          <pre key={`code-${elements.length}`}>
            <code>{codeLines.join('\n')}</code>
          </pre>
        );

        codeLines = [];
        inCode = false;
      } else {
        inCode = true;
      }

      return;
    }

    if (inCode) {
      codeLines.push(line);
      return;
    }

    if (!line.trim()) {
      flushAll();
      return;
    }

    if (/^#{1,4}\s/.test(line)) {
      flushAll();

      const level = line.match(/^#+/)?.[0].length ?? 2;
      const content = line.replace(/^#{1,4}\s/, '');
      const key = `heading-${elements.length}`;

      if (level <= 2) {
        elements.push(<h2 key={key}>{inline(content)}</h2>);
      } else if (level === 3) {
        elements.push(<h3 key={key}>{inline(content)}</h3>);
      } else {
        elements.push(<h4 key={key}>{inline(content)}</h4>);
      }

      return;
    }

    if (line.startsWith('> ')) {
      flushAll();

      elements.push(
        <blockquote key={`quote-${elements.length}`}>
          {inline(line.slice(2))}
        </blockquote>
      );

      return;
    }

    if (/^[-*]\s/.test(line)) {
      flushParagraph();
      flushNumberedList();
      list.push(line.replace(/^[-*]\s/, ''));
      return;
    }

    if (/^\d+\.\s/.test(line)) {
      flushParagraph();
      flushList();
      numberedList.push(line.replace(/^\d+\.\s/, ''));
      return;
    }

    if (/^---+$/.test(line.trim())) {
      flushAll();
      elements.push(<hr key={`hr-${elements.length}`} />);
      return;
    }

    flushList();
    flushNumberedList();
    paragraph.push(line.trim());
  });

  flushAll();

  if (inCode && codeLines.length) {
    elements.push(
      <pre key={`code-${elements.length}`}>
        <code>{codeLines.join('\n')}</code>
      </pre>
    );
  }

  return elements;
}

export default function Article({ post, onBack }: ArticleProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    document.title = `${post.title} | Creative Corner`;
    headingRef.current?.focus();

    return () => {
      document.title = 'Arshia Teotia | Portfolio';
    };
  }, [post.title]);

  return (
    <main className="paper article creative-paper">
      {/* Full-page falling petal atmosphere */}
      <div className="article-leaf-atmosphere" aria-hidden="true">
        {Array.from({ length: 120 }, (_, i) => (
          <span
            className={`article-leaf petal-${i + 1}`}
            key={i}
            style={createPetalStyle(i)}
          />
        ))}
      </div>

      {/* Article content above the petals */}
      <div className="wrap">
        <button
          type="button"
          className="link back"
          onClick={onBack}
        >
          <ArrowLeft size={17} />
          <span>Back to Creative Corner</span>
        </button>

        <div className="article-heading">
          <p className="meta">
            <span>{post.category}</span>
            <span>
              <T>{formatDate(post.date)}</T>
            </span>
            <span>{post.minutes} min read</span>
          </p>

          <h1
            id="article-h"
            ref={headingRef}
            tabIndex={-1}
          >
            <T>{post.title}</T>
          </h1>

          <p className="standfirst">
            <T>{post.summary}</T>
          </p>
        </div>

        <div className="prose">
          {markdown(post.body)}
        </div>

        <div className="article-footer">
          <button
            type="button"
            className="btn"
            onClick={onBack}
          >
            <ArrowLeft size={16} />
            Back to Creative Corner
          </button>
        </div>
      </div>
    </main>
  );
}
