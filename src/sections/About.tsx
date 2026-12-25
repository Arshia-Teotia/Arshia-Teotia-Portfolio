
import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import Reveal from '../components/Reveal';
import { T } from '../components/text';
import { about, journey } from '../data/about';
import { profile } from '../data/profile';
import { getWordOfTheDay } from '../data/wordOfTheDay';

const interests = ['Music', 'Books', 'Series', 'Journaling'] as const;
type Interest = (typeof interests)[number];

const musicTracks = [
  {
    title: 'Walls Could Talk',
    artist: 'Halsey',
    mood: 'A little dramatic, a little nostalgic. The kind of song that makes old memories feel cinematic.',
    style: 'track-one',
  },
  {
    title: "Doin' Time",
    artist: 'Lana Del Rey',
    mood: 'Sun-soaked, dreamy and effortlessly laid-back. A slow afternoon in musical form.',
    style: 'track-two',
  },
  {
    title: 'Girl Like Me',
    artist: 'Shakira',
    mood: 'Confident, playful and full of attitude. A reminder to take up space unapologetically.',
    style: 'track-three',
  },
  {
    title: 'Swim',
    artist: 'Chase Atlantic',
    mood: 'Dark, atmospheric and immersive. One for getting lost in the sound.',
    style: 'track-four',
  },
  {
    title: 'with the IE (way up)',
    artist: 'JENNIE',
    mood: 'Bold, polished and full of main-character energy.',
    style: 'track-five',
  },
];

const books = [
  {
    title: "A Good Girl's Guide to Murder",
    author: 'Holly Jackson',
    description:
      'Pip Fitz-Amobi reopens a supposedly solved local murder case for a school project. As she follows the evidence, the familiar story begins to unravel, revealing secrets her town would rather keep buried.',
    style: 'book-one',
    cover: '/images/books/a-good-girls-guide-to-murder.jpg',
    mark: 'THE CASE FILE',
  },
  {
    title: 'Samsara: Enter the Valley of the Gods',
    author: 'Saksham Garg',
    description:
      'A journey into a hidden Himalayan valley filled with ancient mysteries, extraordinary beings and the possibility of discovering a world beyond the ordinary.',
    style: 'book-two',
    cover: '/images/books/samsara-enter-the-valley-of-the-gods.jpg',
    mark: 'THE HIDDEN VALLEY',
  },
  {
    title: 'Powerless',
    author: 'Lauren Roberts',
    description:
      'In the kingdom of Ilya, the gifted Elites hold power while the Ordinary are cast aside. Paedyn Gray has been hiding in plain sight, but an unexpected encounter draws her into the dangerous Purging Trials.',
    style: 'book-three',
    cover: '/images/books/powerless.jpg',
    mark: 'THE POWERLESS TRILOGY',
  },
  {
    title: 'Jade City',
    author: 'Fonda Lee',
    description:
      'On the island of Kekon, rival clans struggle for control of jade, a precious resource that grants extraordinary abilities. Family loyalty, tradition and ambition collide in a world shaped by power.',
    style: 'book-four',
    cover: '/images/books/jade-city.jpg',
    mark: 'THE GREEN BONE SAGA',
  },
  {
    title: 'The Shadows Between Us',
    author: 'Tricia Levenseller',
    description:
      'Alessandra has a plan to win the Shadow King’s heart, marry him and claim his throne. But court politics and unexpected complications threaten to make her carefully arranged ambitions far less simple.',
    style: 'book-five',
    cover: '/images/books/the-shadows-between-us.jpg',
    mark: 'A SHADOW KINGDOM',
  },
];

const series = [
  {
    title: 'From',
    description:
      'Strangers find themselves trapped in a mysterious town they cannot leave. As they search for answers, the residents must make sense of the place and its unsettling secrets.',
    style: 'series-one',
    poster: '/images/series/from.jpg',
    mark: 'THE TOWN THAT HOLDS YOU',
  },
  {
    title: 'The Vampire Diaries',
    description:
      'In Mystic Falls, Elena Gilbert’s life becomes intertwined with vampire brothers Stefan and Damon Salvatore, drawing her into a world of supernatural secrets and complicated relationships.',
    style: 'series-two',
    poster: '/images/series/the-vampire-diaries.jpg',
    mark: 'MYSTIC FALLS',
  },
  {
    title: 'Happiness',
    description:
      'An infectious disease outbreak leads to a lockdown in a residential apartment building. As uncertainty grows, neighbours face difficult choices about trust, survival and humanity.',
    style: 'series-three',
    poster: '/images/series/happiness.jpg',
    mark: 'A CITY UNDER LOCKDOWN',
  },
  {
    title: 'Game of Thrones',
    description:
      'Powerful houses compete for influence and the Iron Throne across the lands of Westeros, while a much older threat gathers beyond the known world.',
    style: 'series-four',
    poster: '/images/series/game-of-thrones.jpg',
    mark: 'THE SEVEN KINGDOMS',
  },
  {
    title: 'Stranger Things',
    description:
      'When a young boy disappears, a small town is drawn into a mystery involving secret experiments, supernatural forces and a strange girl with extraordinary abilities.',
    style: 'series-five',
    poster: '/images/series/stranger-things.jpg',
    mark: 'THE UPSIDE DOWN',
  },
];

const monthlyMottos = [
  'Shake up a tiny world and see what settles.',
  'Brew something strange and wonderful today.',
  'Follow the light, even the quiet kind.',
  'Steep a little longer; good things take their time.',
  'Every phase is still the whole moon.',
  'Let the sky cry, then grow something.',
  'Hold a little ocean close.',
  'Rise gently, and let the wind be your map.',
  'Be soft, be curious, be a little bit mystical.',
  'Carry your own glow through the dark.',
  'Some magic only grows in quiet corners.',
  'Hang your hopes where the light can find them.',
];

const monthlyThemes = [
  'Snow globes',
  'Potion bottles',
  'Moon moths',
  'Teacups',
  'Crescent moons',
  'Rain clouds',
  'Pearl shells',
  'Hot air balloons',
  'Celestial cats',
  'Lanterns',
  'Mushrooms',
  'Ornaments',
];

const dailyCharms = [
  'A small beginning can become a beautiful chapter.',
  'Give yourself permission to change your mind.',
  'Curiosity will take you somewhere worthwhile.',
  'Make room for something unexpected today.',
  'You do not need the whole map to take the next step.',
  'A quiet moment can hold a brilliant idea.',
  'Let progress be more important than perfection.',
  'Something you learn today may help you tomorrow.',
  'Be generous with your patience, especially towards yourself.',
  'There is still wonder in the ordinary.',
  'Try something just because it interests you.',
  'Your next idea might arrive when you least expect it.',
  'Take a breath. You are allowed to begin again.',
  'Collect moments, not just milestones.',
  'A little courage can open a new door.',
  'Keep a little space in your day for delight.',
  'You are allowed to grow at your own pace.',
  'Let today be an experiment, not an examination.',
  'Notice the small things that make you feel inspired.',
  'An unfinished idea is still an idea worth exploring.',
];

function getLocalDateKey() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function About() {
  const [more, setMore] = useState(false);
  const [selectedInterest, setSelectedInterest] =
    useState<Interest>('Music');
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [selectedSeries, setSelectedSeries] = useState<string | null>(null);
  const [charmOpened, setCharmOpened] = useState(false);
  const [charmMessage, setCharmMessage] = useState('');

  const today = new Date();
  const word = getWordOfTheDay(today);
  const monthIndex = today.getMonth();
  const monthName = today.toLocaleString('en-IN', { month: 'long' });

  useEffect(() => {
    try {
      const savedDate = localStorage.getItem('portfolio-daily-charm-date');
      const savedIndex = localStorage.getItem('portfolio-daily-charm-index');

      if (savedDate === getLocalDateKey() && savedIndex !== null) {
        const index = Number(savedIndex);

        if (Number.isInteger(index) && dailyCharms[index]) {
          setCharmOpened(true);
          setCharmMessage(dailyCharms[index]);
        }
      }
    } catch {
      // The feature still works for the current visit if storage is unavailable.
    }
  }, []);

  const openDailyCharm = () => {
    if (charmOpened) return;

    const index = Math.floor(Math.random() * dailyCharms.length);
    const message = dailyCharms[index];
    setCharmMessage(message);
    setCharmOpened(true);

    try {
      localStorage.setItem('portfolio-daily-charm-date', getLocalDateKey());
      localStorage.setItem('portfolio-daily-charm-index', String(index));
    } catch {
      // Keep the revealed message in component state if storage is unavailable.
    }
  };

  const selectedBookDetails = books.find(
    (book) => book.title === selectedBook
  );

  const selectedSeriesDetails = series.find(
    (show) => show.title === selectedSeries
  );

  return (
    <section id="about" className="paper about" aria-labelledby="about-h">
      <div className="wrap">
        <Reveal as="h2" className="title" variant="wipe">
          <span id="about-h">Part builder, part storyteller</span>
        </Reveal>

        <div className="about-grid">
          <div className="portrait-col">
            <Reveal>
              <div className="portrait-frame">
                <div className="portrait">
                  {profile.portrait ? (
                    <img
                      src={profile.portrait}
                      alt="Portrait of Arshia Teotia"
                      loading="lazy"
                    />
                  ) : (
                    <div className="portrait-empty">
                      <span aria-hidden="true">AT</span>
                      <p><span className="ph">Add your portrait</span></p>
                    </div>
                  )}
                </div>

                <span className="petal p1" aria-hidden="true" />
                <span className="petal p2" aria-hidden="true" />
              </div>
            </Reveal>

            <Reveal className="curiosity-card">
              <span className="curiosity-kicker">
                A LITTLE BEYOND THE CODE
              </span>

              <h3>Things that make me, me.</h3>

              <div className="curiosity-options" aria-label="Explore my interests">
                {interests.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    className="curiosity-option"
                    aria-pressed={selectedInterest === interest}
                    onClick={() => {
                      setSelectedInterest(interest);
                      setSelectedTrack(null);
                      setSelectedBook(null);
                      setSelectedSeries(null);
                    }}
                  >
                    {interest}
                  </button>
                ))}
              </div>

              {selectedInterest === 'Music' && (
                <div className="music-collection">
                  <div className="music-heading">
                    <span>MY CURRENT ROTATION</span>
                    <span aria-hidden="true">♫</span>
                  </div>

                  <div className="floating-tracks">
                    {musicTracks.map((track, index) => (
                      <div className="music-track-wrap" key={track.title}>
                        <button
                          type="button"
                          className={`music-track ${track.style} ${
                            selectedTrack === track.title ? 'is-selected' : ''
                          }`}
                          aria-expanded={selectedTrack === track.title}
                          onClick={() =>
                            setSelectedTrack((previous) =>
                              previous === track.title ? null : track.title
                            )
                          }
                        >
                          <span className="track-number">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="track-art" aria-hidden="true">
                            <span>♫</span>
                          </span>

                          <span className="track-info">
                            <span className="track-title">{track.title}</span>
                            <span className="track-artist">{track.artist}</span>
                          </span>

                          <span className="track-symbol" aria-hidden="true">
                            {selectedTrack === track.title ? '✦' : '↗'}
                          </span>
                        </button>

                        {selectedTrack === track.title && (
                          <p className="track-note" aria-live="polite">
                            {track.mood}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <p className="music-footnote">
                    Little tunes, big feelings.
                  </p>
                </div>
              )}

              {selectedInterest === 'Books' && (
                <div className="collection-panel">
                  <div className="collection-heading">
                    <span>BETWEEN THE PAGES</span>
                    <span aria-hidden="true">✧</span>
                  </div>

                  <div className="floating-tracks collection-floating-cards">
                    {books.map((book, index) => (
                      <div className="music-track-wrap collection-track-wrap" key={book.title}>
                        <button
                          type="button"
                          className={`music-track collection-track ${book.style} ${
                            selectedBook === book.title ? 'is-selected' : ''
                          }`}
                          aria-expanded={selectedBook === book.title}
                          onClick={() =>
                            setSelectedBook((previous) =>
                              previous === book.title ? null : book.title
                            )
                          }
                        >
                          <span className="track-number">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="track-art collection-art" aria-hidden="true">
                            <img
                              src={book.cover}
                              alt=""
                              loading="lazy"
                              onError={(event) => {
                                event.currentTarget.style.display = 'none';
                              }}
                            />
                            <span>✧</span>
                          </span>
                          <span className="track-info">
                            <span className="track-title">{book.title}</span>
                            <span className="track-artist">{book.author}</span>
                          </span>
                          <span className="track-symbol" aria-hidden="true">
                            {selectedBook === book.title ? '✦' : '↗'}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>

                  {selectedBookDetails && (
                    <div className="collection-detail" aria-live="polite">
                      <div className={`cover-preview ${selectedBookDetails.style}`}>
                        <img
                          className="collection-artwork"
                          src={selectedBookDetails.cover}
                          alt={`Cover of ${selectedBookDetails.title} by ${selectedBookDetails.author}`}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = 'none';
                          }}
                        />
                        <span className="cover-mark">
                          {selectedBookDetails.mark}
                        </span>
                        <span className="cover-title">
                          {selectedBookDetails.title}
                        </span>
                        <span className="cover-author">
                          {selectedBookDetails.author}
                        </span>
                      </div>

                      <div className="collection-description">
                        <span className="detail-kicker">BOOK NOTES</span>
                        <h4>{selectedBookDetails.title}</h4>
                        <p>{selectedBookDetails.description}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {selectedInterest === 'Series' && (
                <div className="collection-panel">
                  <div className="collection-heading">
                    <span>THE NEXT EPISODE, PLEASE</span>
                    <span aria-hidden="true">✧</span>
                  </div>

                  <div className="floating-tracks collection-floating-cards">
                    {series.map((show, index) => (
                      <div className="music-track-wrap collection-track-wrap" key={show.title}>
                        <button
                          type="button"
                          className={`music-track collection-track ${show.style} ${
                            selectedSeries === show.title ? 'is-selected' : ''
                          }`}
                          aria-expanded={selectedSeries === show.title}
                          onClick={() =>
                            setSelectedSeries((previous) =>
                              previous === show.title ? null : show.title
                            )
                          }
                        >
                          <span className="track-number">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="track-art collection-art" aria-hidden="true">
                            <img
                              src={show.poster}
                              alt=""
                              loading="lazy"
                              onError={(event) => {
                                event.currentTarget.style.display = 'none';
                              }}
                            />
                            <span>✧</span>
                          </span>
                          <span className="track-info">
                            <span className="track-title">{show.title}</span>
                            <span className="track-artist">SERIES PICK</span>
                          </span>
                          <span className="track-symbol" aria-hidden="true">
                            {selectedSeries === show.title ? '✦' : '↗'}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>

                  {selectedSeriesDetails && (
                    <div className="collection-detail" aria-live="polite">
                      <div className={`poster-preview ${selectedSeriesDetails.style}`}>
                        <img
                          className="collection-artwork"
                          src={selectedSeriesDetails.poster}
                          alt={`Official poster artwork for ${selectedSeriesDetails.title}`}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = 'none';
                          }}
                        />
                        <span className="poster-mark">
                          {selectedSeriesDetails.mark}
                        </span>
                        <span className="poster-title">
                          {selectedSeriesDetails.title}
                        </span>
                        <span className="poster-caption">A SERIES PICK</span>
                      </div>

                      <div className="collection-description">
                        <span className="detail-kicker">SERIES NOTES</span>
                        <h4>{selectedSeriesDetails.title}</h4>
                        <p>{selectedSeriesDetails.description}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {selectedInterest === 'Journaling' && (
                <div className="journal-collection">
                  <div className="collection-heading">
                    <span>DEAR DIARY, A LITTLE SOMETHING...</span>
                    <span aria-hidden="true">✧</span>
                  </div>

                  <div className="word-card">
                    <span className="journal-kicker">WORD OF THE DAY</span>
                    <span className="word-date">
                      {today.toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                    <h4>{word.word}</h4>
                    <p>{word.meaning}</p>
                    <span className="word-decoration" aria-hidden="true">✦</span>
                  </div>

                  <div className="motto-card">
                    <span className="journal-kicker">YOUR {monthName.toUpperCase()} MOTTO</span>
                    <span className="motto-theme">
                      {monthlyThemes[monthIndex]}
                    </span>
                    <p>{monthlyMottos[monthIndex]}</p>
                  </div>

                  <div className="daily-charm">
                    <span className="journal-kicker">A LITTLE DAILY MAGIC</span>
                    <p className="charm-instruction">
                      {charmOpened
                        ? 'Your little message for today.'
                        : 'A tiny surprise is waiting inside.'}
                    </p>

                    <button
                      type="button"
                      className={`charm-button ${charmOpened ? 'is-opened' : ''}`}
                      onClick={openDailyCharm}
                      disabled={charmOpened}
                    >
                      <span className="charm-icon" aria-hidden="true">
                        {charmOpened ? '✧' : '✦'}
                      </span>
                      <span>
                        {charmOpened ? 'Your charm is revealed' : 'Click to reveal your charm'}
                      </span>
                    </button>

                    {charmOpened && (
                      <p className="charm-message" aria-live="polite">
                        “{charmMessage}”
                      </p>
                    )}

                    <span className="charm-footnote">
                      One little charm, once a day.
                    </span>
                  </div>
                </div>
              )}

              <div className="interest-coming-soon" hidden>
                <span aria-hidden="true">✳</span>
                <p>This little collection is still taking shape.</p>
                <span>More fragments coming soon.</span>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal as="p" className="lead">
              I am <mark>curious first</mark> and careful second.{' '}
              {about.lead.split('. ').slice(1).join('. ')}
            </Reveal>

            <div className="chapters">
              {about.chapters.map((chapter, index) => (
                <Reveal key={chapter.title} delay={index * 80}>
                  <h3>{chapter.title}</h3>
                  <p><T>{chapter.body}</T></p>
                </Reveal>
              ))}
            </div>

            <button
              className="more-toggle"
              type="button"
              aria-expanded={more}
              aria-controls="more-about"
              onClick={() => setMore((previous) => !previous)}
            >
              <Plus size={18} />
              {more ? 'Show less' : 'More about me'}
            </button>

            <div
              id="more-about"
              className={`collapse ${more ? 'is-open' : ''}`}
              inert={!more}
            >
              <div>
                <div className="chapters">
                  {about.more.map((chapter, index) => (
                    <Reveal key={chapter.title} delay={index * 80}>
                      <h3>{chapter.title}</h3>
                      <p><T>{chapter.body}</T></p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <h3 className="subtitle">The journey so far</h3>

        <Reveal className="journey" variant="draw">
          <ol>
            {journey.map((item, index) => (
              <li
                key={item.title}
                style={{ transitionDelay: `${300 + index * 220}ms` }}
              >
                <span className="when"><T>{item.when}</T></span>
                <h4>{item.title}</h4>
                <p><T>{item.body}</T></p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
