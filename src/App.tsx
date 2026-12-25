
import { useCallback, useEffect, useRef, useState } from 'react';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Article from './components/Article';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Pulse from './sections/Pulse';
import Creative from './sections/Creative';
import Journey from './sections/Journey';
import Contact from './sections/Contact';
import { posts } from './data/blog';
import { goTo } from './hooks/env';
import { useInteractions } from './hooks/useInteractions';

const readSlug = () =>
  window.location.hash.match(/^#post-([\w-]+)$/)?.[1] ?? null;

export default function App() {
  const [slug, setSlug] = useState(readSlug);
  const pending = useRef<string | null>(
    window.location.hash.slice(1) || null
  );

  const post = posts.find((p) => p.slug === slug);

  useInteractions();

  useEffect(() => {
    const onHash = () => setSlug(readSlug());

    window.addEventListener('hashchange', onHash);

    return () => {
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  useEffect(() => {
    if (post || !pending.current) return;

    const id = pending.current;
    pending.current = null;

    requestAnimationFrame(() => goTo(id));
  }, [post]);

  const navigate = useCallback((id: string) => {
    if (readSlug()) {
      pending.current = id;

      try {
        history.pushState(null, '', `#${id}`);
      } catch {
        /* sandboxed */
      }

      setSlug(null);
    } else {
      goTo(id);
    }
  }, []);

  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          goTo(post ? 'article-h' : 'about');
        }}
      >
        Skip to content
      </a>

      <Nav onNavigate={navigate} />

      <div id="content">
        {post ? (
          <Article
            post={post}
            onBack={() => navigate('creative')}
          />
        ) : (
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Pulse />
            <Creative />
            <Journey />
            <Contact />
          </main>
        )}
      </div>

      <Footer onNavigate={navigate} />

      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
    </>
  );
}
