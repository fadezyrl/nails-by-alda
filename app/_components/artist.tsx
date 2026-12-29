"use client";

import { copy } from "../_lib/content";
import { T, useLanguage } from "./language-provider";
import { PhotoSlot } from "./photo-slot";

export function Artist() {
  const { translate } = useLanguage();

  return (
    <section className="dark meet">
      <PhotoSlot photoKey="alda" label={translate(copy.artistPhoto)} reveal />
      <div>
        <h2 data-reveal>
          <T {...copy.artistTitle} />
        </h2>
        <blockquote data-reveal style={{ ["--d" as string]: "90ms" }}>
          <T {...copy.artistQuote} />
        </blockquote>
        <p data-reveal style={{ ["--d" as string]: "170ms" }}>
          <T {...copy.artistBody} />
        </p>
      </div>
    </section>
  );
}
