'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const photos = [
  {
    src: '/photos/IMG_6937 Medium.jpeg',
    alt: 'A couple smiling together at an aquarium',
    caption: 'Our little adventures',
  },
  {
    src: '/photos/IMG_7725 Medium.jpeg',
    alt: 'A smiling woman standing in front of an aquarium',
    caption: 'Your beautiful smile',
  },
  {
    src: '/photos/classicu 2026-12-13 144825EA3DA4E5BF49 Medium.jpeg',
    alt: 'A woman smiling for a portrait',
    caption: 'A moment to treasure',
  },
  {
    src: '/photos/1f993bb2-000b-4883-982f-dd5274b4cf69.JPG',
    alt: 'A woman smiling and making peace signs',
    caption: 'Always shining bright',
  },
  {
    src: '/photos/IMG_3958 Medium.jpeg',
    alt: 'A woman holding flowers by the water',
    caption: 'Flowers for you',
  },
  {
    src: '/photos/IMG_5903 Medium.jpeg',
    alt: 'A couple posing together',
    caption: 'Better together',
  },
  {
    src: '/photos/IMG_6369 Medium.jpeg',
    alt: 'A woman smiling at a table with pastries',
    caption: 'The sweetest moments',
  },
];

function Sparkle({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`sparkle ${className}`}>
      ✳
    </span>
  );
}

function Letter({
  onContinue,
  buttonLabel,
}: {
  onContinue: () => void;
  buttonLabel: string;
}) {
  return (
    <div className="letter-card">
      <span className="letter-top">
        A NOTE FOR YOU <span>♥</span>
      </span>
      <div className="letter-photo">
        <Image
          src="/photos/1f993bb2-000b-4883-982f-dd5274b4cf69.JPG"
          alt="A smiling birthday portrait"
          fill
          sizes="80px"
        />
      </div>
      <p className="letter-greeting">Sayangku Nida Amala❤️,</p>
      <p>Happy Birthday, Sayangku Nida Amala! Happy 25th Birthday!!!</p>
      <p>Udahh makin dewasaa sayangkuu.</p>
      <p>
        Semoga dengan bertambahnya usia, kamu bisa semakin dewasa dan diberi
        kesembatan buat melanjutkan studi S2 nyaa sayangg.
      </p>
      <p>
        Semogaa diberi rejeki yang lebih, dimudahkan segala urusannyaa, dan
        selalu bahagiaa sama akuu sayangg ❤️.
      </p>
      <p>Semoga impian kamu bisaa tercapai satu persatu di tahun ini.</p>
      <p>
        Semogaa tahun depan kamu bisaa ngelakuin atau kerjaa yang kamu
        pengeninn, dikasi gaji yang lebihh sayangg
      </p>
      <p>
        I&apos;ve always believe in you my love, and I will always support you
        no matter what.
      </p>
      <p>
        Yukk kitaa jalaninn tahun inii dan tahun depann dan seterusnyaa
        bersama-sama sayangg ❤️
      </p>
      <p>Happy birthday, sayangg!</p>

      <p className="letter-signoff">
        Yours only, <span>♡</span>
      </p>
      <button className="letter-close" onClick={onContinue}>
        {buttonLabel}
      </button>
    </div>
  );
}

export default function Home() {
  const [intro, setIntro] = useState<
    'surprise' | 'opening' | 'letter' | 'page'
  >('surprise');
  const [letterOpen, setLetterOpen] = useState(false);
  const [photo, setPhoto] = useState(0);
  const [lovedPhotos, setLovedPhotos] = useState<string[]>([]);
  const [fireworks, setFireworks] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const envelopeRef = useRef<HTMLButtonElement>(null);
  const introHeading = useRef<HTMLHeadingElement>(null);
  const pageHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (intro !== 'page') return;
    const timer = window.setInterval(() => {
      setPhoto((current) => (current + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [intro]);

  useEffect(() => {
    if (intro === 'letter') introHeading.current?.focus();
    if (intro === 'page') pageHeading.current?.focus();
  }, [intro]);

  const celebrate = () => setFireworks((current) => current + 1);
  const openLetter = () => {
    setLetterOpen(true);
    celebrate();
  };
  const revealLetter = () => {
    envelopeRef.current
      ?.getAnimations()
      .forEach((animation) => animation.cancel());
    openLetter();
    setIntro('opening');
  };
  const tryOpening = () => {
    if (attempts >= 2) {
      revealLetter();
      return;
    }

    setAttempts(attempts + 1);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      envelopeRef.current
        ?.getAnimations()
        .forEach((animation) => animation.cancel());
      envelopeRef.current?.animate(
        [
          { transform: 'translateX(0) rotate(-4deg)' },
          { transform: 'translateX(-10px) rotate(-8deg)' },
          { transform: 'translateX(10px) rotate(0deg)' },
          { transform: 'translateX(-7px) rotate(-7deg)' },
          { transform: 'translateX(7px) rotate(-1deg)' },
          { transform: 'translateX(0) rotate(-4deg)' },
        ],
        { duration: 450, easing: 'ease-in-out' },
      );
    }
  };
  const changePhoto = (direction: number) => {
    setPhoto(
      (current) => (current + direction + photos.length) % photos.length,
    );
  };
  const currentPhoto = photos[photo];
  const isLoved = lovedPhotos.includes(currentPhoto.src);
  const toggleLove = () => {
    setLovedPhotos((current) =>
      current.includes(currentPhoto.src)
        ? current.filter((src) => src !== currentPhoto.src)
        : [...current, currentPhoto.src],
    );
  };

  return (
    <main>
      {fireworks > 0 && (
        <div className="fireworks" key={fireworks} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((burst) => (
            <div className={`firework firework-${burst + 1}`} key={burst}>
              {Array.from({ length: 12 }, (_, ray) => (
                <i key={ray} style={{ '--ray': ray } as React.CSSProperties} />
              ))}
            </div>
          ))}
        </div>
      )}

      {intro !== 'page' ? (
        <div className="intro-shell">
          <div className="intro-top">
            <span>✳ &nbsp; A LITTLE SOMETHING FOR YOU</span>
            <span>♡</span>
          </div>
          <div
            className={`intro-content ${intro === 'letter' ? 'letter-view' : ''}`}
          >
            {intro === 'surprise' || intro === 'opening' ? (
              <>
                <span className="intro-kicker">SPECIAL DELIVERY FOR YOU</span>
                <h1>
                  You&apos;ve got <em>love mail.</em>
                </h1>
                <p>Please open with care.</p>
                <div className="intro-envelope-scene">
                  <Sparkle className="intro-sparkle intro-sparkle-one" />
                  <Sparkle className="intro-sparkle intro-sparkle-two" />
                  <span className="intro-heart">♡</span>
                  <div className="try-harder-message" aria-live="polite">
                    {attempts > 0 && intro === 'surprise' && (
                      <span key={attempts}>
                        {attempts === 1
                          ? 'Try harder!'
                          : 'Almost there, try harder!'}{' '}
                        ♡
                      </span>
                    )}
                  </div>
                  <button
                    ref={envelopeRef}
                    className={`envelope intro-envelope ${intro === 'opening' ? 'is-opening' : ''}`}
                    onClick={tryOpening}
                    onAnimationEnd={(event) => {
                      if (
                        event.target === event.currentTarget &&
                        event.animationName === 'envelope-open'
                      ) {
                        setIntro('letter');
                      }
                    }}
                    disabled={intro === 'opening'}
                    aria-label="Open your birthday surprise"
                  >
                    <span className="envelope-back" />
                    <span className="envelope-flap" />
                    <span className="envelope-front" />
                    <span className="wax-seal">♥</span>
                  </button>
                </div>
                <button
                  className="intro-open"
                  onClick={tryOpening}
                  disabled={intro === 'opening'}
                >
                  TAP TO OPEN YOUR SURPRISE <span>↗</span>
                </button>
                <span className="intro-hint">Guess what inside ♡</span>
              </>
            ) : (
              <>
                <span className="intro-kicker">
                  A LITTLE NOTE, JUST FOR YOU
                </span>
                <h1 ref={introHeading} tabIndex={-1}>
                  Happy Birthday
                  <br />
                  <em>Nida Amala.</em>
                </h1>
                <p>Guess whose just turn 25 today.</p>
                <Letter
                  onContinue={() => setIntro('page')}
                  buttonLabel="CONTINUE TO YOUR SURPRISE ↗"
                />
                <span className="intro-hint">
                  There&apos;s more magic waiting for you ♡
                </span>
              </>
            )}
          </div>
          <div className="intro-bottom">
            <span>MADE WITH LOVE</span>
            <span>JUST FOR YOU &nbsp; ♥</span>
          </div>
        </div>
      ) : (
        <div className="page-shell">
          <header className="site-header">
            <a className="brand" href="#top" aria-label="For you, back to top">
              <span className="brand-icon">♡</span> Nida Amala
              <span className="brand-dot">.</span>
            </a>
            <span className="header-note">
              <span>✦</span> MADE WITH LOVE, JUST FOR YOU
            </span>
            <a className="header-link" href="#memories">
              THE LITTLE THINGS <span>↗</span>
            </a>
          </header>

          <section className="hero" id="top">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-line" /> A LITTLE SOMETHING FOR YOU{' '}
                <span>✳</span>
              </div>
              <h1 ref={pageHeading} tabIndex={-1}>
                Happy Birthday
                <br /> <em>Nida Amala.</em>
                <span className="title-sparkle">✳</span>
              </h1>
              <p className="hero-description">
                Guess whose just turned 25 today.``
              </p>
              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={letterOpen ? celebrate : openLetter}
                >
                  {letterOpen ? 'Make some magic' : 'Open your letter'}{' '}
                  <span>↗</span>
                </button>
                <span className="action-note">
                  a little surprise awaits <span>♡</span>
                </span>
              </div>
              <div className="hero-bottom">
                <span className="tiny-flower">✿</span>
                <span>
                  FOR YOUR SPECIAL DAY
                  <br />
                  <strong>AND EVERY DAY AFTER.</strong>
                </span>
              </div>
            </div>

            <div
              className={`letter-scene ${letterOpen ? 'has-open-letter' : ''}`}
            >
              <div className="scene-top">
                <span>HANDLE WITH LOVE</span>
                <span>NO. 001 / FOR YOU</span>
              </div>
              <Sparkle className="scene-sparkle one" />
              <Sparkle className="scene-sparkle two" />
              <span className="floating-heart heart-one">♡</span>
              <span className="floating-heart heart-two">♡</span>
              <div className={`envelope-wrap ${letterOpen ? 'is-open' : ''}`}>
                {!letterOpen ? (
                  <button
                    className="envelope"
                    onClick={openLetter}
                    aria-label="Open your birthday letter"
                  >
                    <span className="envelope-back" />
                    <span className="envelope-flap" />
                    <span className="envelope-front" />
                    <span className="wax-seal">♥</span>
                  </button>
                ) : (
                  <Letter
                    onContinue={() => setLetterOpen(false)}
                    buttonLabel="CLOSE LETTER ×"
                  />
                )}
              </div>
              <div className="scene-bottom">
                <span>A LITTLE LOVE NOTE</span>
                <span>
                  SEALED WITH A KISS <span>♡</span>
                </span>
              </div>
              <div className="round-stamp">
                <span>MADE FOR YOU · WITH LOVE · </span>
                <b>♥</b>
              </div>
            </div>
            <div className="vertical-note">
              A DAY AS LOVELY AS YOU ARE &nbsp; ✳ &nbsp; A DAY AS LOVELY AS YOU
              ARE
            </div>
          </section>

          <div className="ticker" aria-hidden="true">
            <span>YOU ARE SO LOVED</span>
            <b>✳</b>
            <span>HAPPY BIRTHDAY, NIDA AMALA</span>
            <b>✳</b>
            <span>MAKE A WISH</span>
            <b>✳</b>
            <span>YOU ARE SO LOVED</span>
            <b>✳</b>
            <span>HAPPY BIRTHDAY, BEAUTIFUL</span>
            <b>✳</b>
          </div>

          <section className="memories" id="memories">
            <div className="memories-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> A LITTLE WALK DOWN MEMORY
                  LANE
                </div>
                <h2>
                  Let's add more <em>memories.</em>
                </h2>
              </div>
              <p>
                A few lovely moments, just for you.
                <br />
                Here&apos;s to making so many more. <span>♡</span>
              </p>
            </div>

            <div className="memory-layout">
              <div className="memory-aside">
                <span className="aside-number">
                  01 — {String(photos.length).padStart(2, '0')}
                </span>
                <div className="aside-doodle">✳</div>
                <p>
                  Collecting moments
                  <br />
                  <em>&amp; keeping them close.</em>
                </p>
                <span className="aside-small">
                  THE SWEETEST KIND OF FOREVER
                </span>
              </div>
              <div className="photo-frame">
                <div className="photo-image">
                  <Image
                    key={currentPhoto.src}
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    fill
                    sizes="(max-width: 700px) 85vw, 58vw"
                    priority
                  />
                  <span className="photo-counter">
                    {String(photo + 1).padStart(2, '0')} /{' '}
                    {String(photos.length).padStart(2, '0')}
                  </span>
                  <button
                    className="photo-heart"
                    onClick={toggleLove}
                    aria-label={
                      isLoved
                        ? 'Remove photo from favorites'
                        : 'Love this photo'
                    }
                    aria-pressed={isLoved}
                  >
                    <span
                      key={isLoved ? 'loved' : 'unloved'}
                      aria-hidden="true"
                    >
                      {isLoved ? '♥' : '♡'}
                    </span>
                  </button>
                </div>
                <div className="photo-footer">
                  <div>
                    <span className="photo-label">
                      A LITTLE MOMENT TO REMEMBER
                    </span>
                    <p>
                      {photos[photo].caption} <span>♡</span>
                    </p>
                  </div>
                  <div className="photo-controls">
                    <button
                      onClick={() => changePhoto(-1)}
                      aria-label="Previous photo"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => changePhoto(1)}
                      aria-label="Next photo"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
              <div className="memory-side-note">
                <span>THE GOOD OLD DAYS</span>
                <b>♡</b>
                <span>AND THE ONES TO COME</span>
              </div>
            </div>
            <div className="slide-dots" aria-label="Choose a photo">
              {photos.map((item, index) => (
                <button
                  key={item.src}
                  className={index === photo ? 'active' : ''}
                  onClick={() => setPhoto(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-pressed={index === photo}
                />
              ))}
            </div>
          </section>

          <section className="closing">
            <Sparkle />
            <span>ONE LAST LITTLE REMINDER</span>
            <h2>
              You make life <em>beautiful.</em>
            </h2>
            <p>Here&apos;s to you, today and always.</p>
            <button onClick={celebrate}>
              A LITTLE MORE MAGIC <span>✳</span>
            </button>
          </section>
          <footer>
            <span>
              MADE WITH <b>♥</b> FOR YOU
            </span>
            <a href="#top">BACK TO THE TOP ↑</a>
            <span>HAPPY BIRTHDAY, ALWAYS.</span>
          </footer>
        </div>
      )}
    </main>
  );
}
