import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { reducedMotion } from '../hooks/env';

/** Content is visible by default; only elements still below the fold wait to be revealed. */
export default function Reveal({ children, as: Tag = 'div', className = '', delay = 0, variant = 'rise' }: {
  children?: ReactNode; as?: ElementType; className?: string; delay?: number; variant?: 'rise' | 'wipe' | 'draw';
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (reducedMotion() || el.getBoundingClientRect().top < window.innerHeight * 0.9) { el.classList.add('is-in'); return; }
    el.classList.add('wait');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal reveal-${variant} ${className}`} style={{ '--delay': `${delay}ms` } as CSSProperties}>{children}</Tag>;
}
