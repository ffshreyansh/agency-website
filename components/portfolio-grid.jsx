"use client";

import { useState } from "react";
import portfolioProjects from "@/public/portfolio.json";

const categories = [
  "All",
  ...new Set(portfolioProjects.map((project) => project.category)),
];

export default function PortfolioGrid() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === active);

  return (
    <>
      <div className="mb-[30px] flex flex-wrap gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-medium transition-colors ${
              active === cat
                ? "border-ink bg-ink text-white"
                : "border-line bg-white text-ink-2 hover:border-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col items-start rounded-2xl border border-line bg-white p-6"
          >
            <p className="text-sm font-medium text-cyan-ink">{project.category}</p>
            <h3 className="mb-2 mt-4 text-[20px] font-semibold text-ink">
              {project.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-muted">
              {project.tagline}
            </p>
            <p className="mt-4 text-[13px] text-ink-2">
              {project.meta.services.join(" / ")}
            </p>
            <a
              href={project.meta.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto pt-6 text-sm font-semibold text-ink underline underline-offset-4 hover:text-cyan-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Visit live project
            </a>
          </article>
        ))}
      </div>
    </>
  );
}