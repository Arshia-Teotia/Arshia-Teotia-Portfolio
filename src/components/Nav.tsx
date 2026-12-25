
import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';

export const primary = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['pulse', 'IndiaAI Pulse'],
  ['creative', 'Creative Corner'],
  ['journey', 'Experience'],
  ['contact', 'Contact'],
] as const;

export default function Nav({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = 'home';

      document
        .querySelectorAll<HTMLElement>('main > section[id]')
        .forEach((section) => {
          if (section.getBoundingClientRect().top <= line) {
            current = section.id;
          }
        });

      setActive((previous) =>
        previous === current ? previous : current
      );
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navigate = (id: string) => {
    document.body.style.overflow = '';
    setOpen(false);
    onNavigate(id);
  };

  const link = (id: string, label: string) => (
    <a
      href={`#${id}`}
      aria-current={active === id ? 'location' : undefined}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        navigate(id);
      }}
    >
      {label}
    </a>
  );

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <a
        className="brand"
        href="#home"
        onClick={(event) => {
          event.preventDefault();
          navigate('home');
        }}
      >
        Arshia Teotia
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label={
          open ? 'Close navigation menu' : 'Open navigation menu'
        }
        onClick={() => setOpen((previous) => !previous)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav id="nav-links" aria-label="Main navigation">
        <ul>
          {primary.map(([id, label]) => (
            <li key={id}>{link(id, label)}</li>
          ))}
        </ul>
      </nav>

      <span className="progress" aria-hidden="true" />
    </header>
  );
}
