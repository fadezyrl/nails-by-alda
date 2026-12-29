"use client";

import { copy, fadezyUrl } from "../_lib/content";
import { T } from "./language-provider";
import { SiteLogo } from "./site-logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a
        className="footer-logo"
        href="#top"
        aria-label="Nails by Alda"
        data-reveal
      >
        <SiteLogo variant="footer" />
      </a>
      <p data-reveal style={{ ["--d" as string]: "90ms" }}>
        <T {...copy.poweredBy} />{" "}
        <a href={fadezyUrl} target="_blank" rel="noopener noreferrer">
          Fadezy
        </a>
      </p>
    </footer>
  );
}

