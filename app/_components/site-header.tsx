"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "../_lib/content";
import { T, useLanguage } from "./language-provider";
import { SiteLogo } from "./site-logo";

export function SiteHeader() {
  const { locale, toggleLocale, translate } = useLanguage();
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const holdUntil = useRef(0);

  useEffect(() => {
    const nav = document.querySelector("nav");

    function setNavHeight() {
      if (nav instanceof HTMLElement) {
        document.documentElement.style.setProperty(
          "--nav-h",
          `${nav.offsetHeight}px`,
        );
      }
    }

    function onScroll() {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Date.now() < holdUntil.current || y < 16) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
      } else if (delta < -8) {
        setHidden(false);
      }
      lastY.current = y;
    }

    function onHashChange() {
      holdUntil.current = Date.now() + 900;
      setHidden(false);
    }

    function onFocusIn() {
      setHidden(false);
    }

    setNavHeight();
    lastY.current = window.scrollY;

    window.addEventListener("resize", setNavHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    nav?.addEventListener("focusin", onFocusIn);
    return () => {
      window.removeEventListener("resize", setNavHeight);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      nav?.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return (
    <nav className={hidden ? "is-hidden" : undefined}>
      <a className="brand" href="#top" aria-label="Nails by Alda">
        <SiteLogo />
      </a>
      <div>
        <a className="l" href="#portfolio">
          <T {...copy.navPortfolio} />
        </a>
        <a className="l" href="#menu">
          <T {...copy.navMenu} />
        </a>
        <a className="l" href="#reviews">
          <T {...copy.navReviews} />
        </a>
        <button
          type="button"
          onClick={toggleLocale}
          aria-label={translate(copy.langAria)}
        >
          {locale === "sq" ? "EN" : "SQ"}
        </button>
        <a href="#book">
          <T {...copy.navBook} />
        </a>
      </div>
    </nav>
  );
}
