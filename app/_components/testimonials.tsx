"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { copy, testimonials } from "../_lib/content";
import { T, useLanguage } from "./language-provider";

export function Testimonials() {
  const { translate } = useLanguage();
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = testimonials.length;
  const current = testimonials[index];

  function goTo(nextIndex: number) {
    setIndex((nextIndex + total) % total);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  }

  function onTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) {
      return;
    }
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) {
      return;
    }
    goTo(delta < 0 ? index + 1 : index - 1);
  }

  return (
    <section
      className="voices"
      id="reviews"
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-roledescription="carousel"
      aria-label={translate(copy.testimonialsTitle)}
    >
      <h2 data-reveal>
        <T {...copy.testimonialsTitle} />
      </h2>
      <div
        className="stage"
        data-reveal
        style={{ ["--d" as string]: "90ms" }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <blockquote key={current.id} aria-live="polite">
          <T {...current.quote} />
        </blockquote>
        <p className="who">{current.name}</p>
      </div>
      <div className="ctrl" data-reveal style={{ ["--d" as string]: "160ms" }}>
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label={translate(copy.testimonialsPrev)}
        >
          ←
        </button>
        <div className="dots">
          {testimonials.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${translate(copy.testimonialsDot)} ${itemIndex + 1}`}
              aria-current={itemIndex === index ? "true" : undefined}
              onClick={() => goTo(itemIndex)}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label={translate(copy.testimonialsNext)}
        >
          →
        </button>
      </div>
    </section>
  );
}
