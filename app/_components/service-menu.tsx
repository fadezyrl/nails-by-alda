"use client";

import { copy, treatments } from "../_lib/content";
import { T } from "./language-provider";

export function ServiceMenu() {
  return (
    <section className="dark" id="menu">
      <div className="menu">
        <h2 data-reveal>
          <T {...copy.menuTitle} />
        </h2>
        <dl>
          {treatments.map((treatment, index) => (
            <div
              key={treatment.id}
              data-reveal
              style={{ ["--d" as string]: `${Math.min(index, 7) * 55}ms` }}
            >
              <dt>
                <T {...treatment.name} />
                {"detail" in treatment ? (
                  <small>
                    <T {...treatment.detail} />
                  </small>
                ) : null}
              </dt>
              <dd>{treatment.price}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
