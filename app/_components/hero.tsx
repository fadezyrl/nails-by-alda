"use client";

import { copy } from "../_lib/content";
import { T, useLanguage } from "./language-provider";
import { PhotoSlot } from "./photo-slot";

export function Hero() {
  const { translate } = useLanguage();

  return (
    <section className="hero">
      <PhotoSlot photoKey="hero" label={translate(copy.heroPhoto)} reveal />
      <div className="t">
        <h1>
          <span data-reveal style={{ ["--d" as string]: "80ms" }}>
            <T {...copy.heroTitleLine1} />
          </span>
          <i data-reveal style={{ ["--d" as string]: "180ms" }}>
            <T {...copy.heroTitleLine2} />
          </i>
        </h1>
        <p data-reveal style={{ ["--d" as string]: "280ms" }}>
          <T {...copy.heroLead} />
        </p>
        <a
          className="cta"
          href="#book"
          data-reveal
          style={{ ["--d" as string]: "380ms" }}
        >
          <T {...copy.heroCta} />
        </a>
      </div>
    </section>
  );
}
