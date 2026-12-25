import Blossom from '../components/Blossom';
import { SplitText } from '../components/text';
import { profile } from '../data/profile';
import { goTo } from '../hooks/env';

/* Small objects from Arshia's world, drifting without gravity. */
const Chip = () => (
  <svg viewBox="0 0 90 120"><rect x="8" y="4" width="74" height="112" rx="5" fill="#1d2552" stroke="#8f9ac9" />
    <rect x="22" y="14" width="46" height="46" rx="3" fill="#c9d0ea" /><path d="M28 24h34v6H28v6h34v6H40" fill="none" stroke="#1d2552" strokeWidth="2" />
    {Array.from({ length: 8 }, (_, i) => <g key={i} fill="#ffd9a8"><circle cx="15" cy={24 + i * 11} r="2.5" /><circle cx="75" cy={24 + i * 11} r="2.5" /></g>)}
    <rect x="34" y="102" width="22" height="14" fill="#8f9ac9" /></svg>
);
const Volume = () => (
  <svg viewBox="0 0 100 90"><path d="M8 26 62 8l32 14-54 20z" fill="#eeeff5" /><path d="M40 42 94 22v38L40 82z" fill="#b9bfd8" /><path d="M8 26l32 16v40L8 64z" fill="#c2396f" />
    <path d="M44 48 90 31M44 56l46-17M44 64l46-17M44 72l46-17" stroke="#7d84a8" fill="none" /></svg>
);
const Orbit = () => (
  <svg viewBox="0 0 100 100" fill="none" stroke="#c9d0ea"><circle cx="50" cy="50" r="44" /><ellipse cx="50" cy="50" rx="44" ry="15" /><ellipse cx="50" cy="50" rx="17" ry="44" />
    <path d="M50 22 56 50 50 78 44 50Z" fill="#ff8db5" stroke="none" /></svg>
);

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="grain" aria-hidden="true" />
      <div className="hero-art" data-parallax="-0.12"><Blossom /></div>
      <div className="floaters" aria-hidden="true">
        <span className="floater f-chip" data-float="34"><span><Chip /></span></span>
        <span className="floater f-book" data-float="-24"><span><Volume /></span></span>
        <span className="floater f-orbit" data-float="18"><span><Orbit /></span></span>
      </div>
      <div className="wrap hero-copy">
        <h1 className="hero-name"><SplitText text="Arshia" delay={150} /> <SplitText text="Teotia" delay={420} /></h1>
        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-intro">{profile.intro}</p>
        <ul className="roles">{profile.roles.map((r) => <li key={r}>{r}</li>)}</ul>
        <div className="actions">
          <button className="btn btn-solid" data-magnetic onClick={() => goTo('projects')}>Explore my work</button>
          <button className="btn" data-magnetic onClick={() => goTo('about')}>About me</button>
        </div>
      </div>
      <p className="hero-motto">“{profile.motto}”</p>
      <button className="scroll-cue" onClick={() => goTo('about')}><span aria-hidden="true" />Scroll</button>
    </section>
  );
}
