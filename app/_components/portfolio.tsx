"use client";

import { useRef, useState } from "react";
import { copy, galleryCategories, galleryItems } from "../_lib/content";
import { T, useLanguage } from "./language-provider";
import { PhotoSlot } from "./photo-slot";

export function Portfolio() {
  const { translate } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [activePhoto, setActivePhoto] = useState<{
    photoKey: string;
    label: string;
  } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openPhoto(photoKey: string, label: string) {
    setActivePhoto({ photoKey, label });
    dialogRef.current?.showModal();
  }

  return (
    <section id="portfolio">
      <h2 data-reveal>
        <T {...copy.portfolioTitle} />
      </h2>
      <div className="filters" data-reveal style={{ ["--d" as string]: "80ms" }}>
        {galleryCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={filter === category.id}
            onClick={() => setFilter(category.id)}
          >
            <T {...category.label} />
          </button>
        ))}
      </div>
      <div className={filter === "all" ? "gal" : "gal f"}>
        {galleryItems.map((item, index) => {
          const hidden = filter !== "all" && item.category !== filter;
          const label = translate(item.label);
          return (
            <button
              key={item.id}
              type="button"
              hidden={hidden}
              data-reveal
              style={{ ["--d" as string]: `${Math.min(index, 8) * 60}ms` }}
              onClick={() => openPhoto(item.photoKey, label)}
            >
              <PhotoSlot photoKey={item.photoKey} label={label} />
            </button>
          );
        })}
      </div>
      <dialog ref={dialogRef} onClose={() => setActivePhoto(null)}>
        {activePhoto ? (
          <PhotoSlot photoKey={activePhoto.photoKey} label={activePhoto.label} />
        ) : (
          <figure />
        )}
        <form method="dialog">
          <button type="submit">
            <T {...copy.close} />
          </button>
        </form>
      </dialog>
    </section>
  );
}
