'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { ArrowLink, type LinkItem } from './primitives';
import { step } from './step';
import styles from './HeroSlider.module.css';

export interface Slide {
  readonly image: string;
  /** CSS object-position: the part of the picture to keep when it is cropped. */
  readonly focus?: string;
  readonly title: string;
  readonly place: string;
  readonly cta: LinkItem;
}

const SWIPE_DISTANCE = 50;

/**
 * Full-width slideshow. The progress bar is the timer: when it finishes filling, the next slide starts,
 * so pausing the bar pauses the show. With reduced motion the bar never runs and nothing moves by itself.
 */
export function HeroSlider({ slides, seconds = 6 }: { slides: readonly Slide[]; seconds?: number }) {
  const [show, setShow] = useState<{ index: number; previous: number | null }>({ index: 0, previous: null });
  const [paused, setPaused] = useState(false);
  const [keyboardInside, setKeyboardInside] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (to: number) =>
    setShow((now) => {
      const index = (to + slides.length) % slides.length;
      return index === now.index ? now : { index, previous: now.index };
    });

  const stateOf = (i: number) => (i === show.index ? 'active' : i === show.previous ? 'leaving' : 'waiting');

  return (
    <section
      className={styles.slider}
      aria-roledescription="carousel"
      aria-label="Featured"
      data-paused={paused || keyboardInside}
      style={{ '--seconds': `${seconds}s` } as CSSProperties}
      onFocus={(event) => setKeyboardInside(event.target.matches(':focus-visible'))}
      onBlur={() => setKeyboardInside(false)}
      onKeyDown={(event) => {
        const move = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (move === 0) return;
        const next = (show.index + move + slides.length) % slides.length;
        go(next);
        // The old slide becomes unreachable, so focus moves to the new dot and the show stays paused.
        dots.current[next]?.focus({ preventScroll: true });
      }}
      onPointerDown={(event) => {
        swipeStart.current = event.pointerType === 'mouse' ? null : event.clientX;
      }}
      onPointerUp={(event) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (start === null || Math.abs(event.clientX - start) < SWIPE_DISTANCE) return;
        go(show.index + (event.clientX < start ? 1 : -1));
      }}
    >
      {slides.map((slide, i) => {
        const Heading = i === 0 ? 'h1' : 'h2';
        return (
          <div
            key={slide.image}
            className={styles.slide}
            data-state={stateOf(i)}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            inert={i !== show.index}
          >
            <div className={styles.picture}>
              <img
                src={slide.image}
                alt=""
                fetchPriority={i === 0 ? 'high' : 'low'}
                style={{ objectPosition: slide.focus ?? 'center' }}
              />
            </div>
            <div className={styles.copy}>
              <Heading aria-label={slide.title}>
                {slide.title.split(' ').map((word, w) => (
                  <span key={`${word}-${w}`} className={styles.mask} aria-hidden>
                    <span style={step(w)}>{word}</span>
                  </span>
                ))}
              </Heading>
              <div className={styles.cta}>
                <ArrowLink {...slide.cta} />
              </div>
            </div>
            <p className={styles.place}>{slide.place}</p>
          </div>
        );
      })}

      <div className={styles.controls}>
        {slides.map((slide, i) => (
          <button
            key={slide.image}
            ref={(button) => {
              dots.current[i] = button;
            }}
            type="button"
            className={styles.dot}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === show.index}
            onClick={() => go(i)}
          >
            <span onAnimationEnd={() => go(i + 1)} />
          </button>
        ))}
        <button
          type="button"
          className={styles.pause}
          aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? '▶' : '❚❚'}
        </button>
      </div>
    </section>
  );
}
