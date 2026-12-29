"use client";

import dynamic from "next/dynamic";
import {
  copy,
  instagramUrl,
  mapsUrl,
  openingHours,
  studioAddress,
} from "../_lib/content";
import { T } from "./language-provider";

const StudioMap = dynamic(
  () => import("./studio-map").then((module) => module.StudioMap),
  {
    ssr: false,
    loading: () => <div className="map-shell" aria-hidden="true" />,
  },
);

export function Booking() {
  return (
    <section className="dark book" id="book">
      <h2 data-reveal>
        <T {...copy.bookTitle} />
      </h2>
      <a
        className="cta"
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-reveal
        style={{ ["--d" as string]: "90ms" }}
      >
        <T {...copy.bookCta} />
      </a>
      <div className="info">
        <p data-reveal style={{ ["--d" as string]: "140ms" }}>
          <T {...copy.bookHint} />
        </p>
        <div className="visit" data-reveal style={{ ["--d" as string]: "200ms" }}>
          <p className="label">
            <T {...copy.addressLabel} />
          </p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            <T {...studioAddress} />
          </a>
          <p className="label">
            <T {...copy.hoursLabel} />
          </p>
          <dl className="hours">
            {openingHours.map((entry) => (
              <div key={entry.id}>
                <dt>
                  <T {...entry.day} />
                </dt>
                <dd>
                  <T {...entry.hours} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="map-wrap" data-reveal style={{ ["--d" as string]: "260ms" }}>
          <StudioMap />
        </div>
      </div>
      <p className="brand" data-reveal>
        <T {...copy.brand} />
      </p>
    </section>
  );
}
