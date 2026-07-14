"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy, WorkCategory } from "@/lib/cases";


const CATEGORIES: { label: string; value: WorkCategory | "All" }[] = [
  { label: "All", value: "All" },
  { label: "AI Studio", value: "AI Campaign Studio" },
  { label: "Design Operation", value: "Design Operation" },
  { label: "Product Design", value: "Product Design" },
];

const CARD_COLORS = [
  { bg: "#F0EDF4", text: "#7B2D5C" },
  { bg: "#0A1628", text: "#C8F542" },
  { bg: "#E8E4DC", text: "#212121" },
  { bg: "#1C2B3A", text: "#F5F5F5" },
  { bg: "#F5F0E8", text: "#4A3728" },
  { bg: "#1C1C1C", text: "#C8F542" },
];


function ProjectCard({
  project,
  query,
  colorIndex,
}: {
  project: CaseStudy;
  query: string;
  colorIndex: number;
}) {
  const highlight = (text: string) => {
    if (!query) return <>{text}</>;
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return <>{text}</>;
    return (
      <>
        {text.slice(0, idx)}
        <mark className="bg-[#C8F542]/40 text-[#212121] rounded-sm not-italic">
          {text.slice(idx, idx + query.length)}
        </mark>
        {text.slice(idx + query.length)}
      </>
    );
  };

  const { bg, text } = CARD_COLORS[colorIndex % CARD_COLORS.length];

  return (
    <Link
      href={`/work/${project.id}`}
      className="group flex flex-col gap-3 no-underline cursor-pointer"
    >
      {/* Thumbnail */}
      {project.images?.thumbnail ? (
        <div className="rounded-2xl overflow-hidden relative h-[220px] transition-transform duration-200 group-hover:-translate-y-1">
          <Image
            src={project.images.thumbnail}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
          />
        </div>
      ) : (
        <div
          className="rounded-2xl min-h-[220px] p-6 flex flex-col justify-between overflow-hidden transition-transform duration-200 group-hover:-translate-y-1"
          style={{ background: bg, color: text }}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm opacity-60">{project.year}</span>
            {project.featured && (
              <span
                className="text-xs px-2.5 py-0.5 rounded-full border border-current"
                style={{ opacity: 0.5 }}
              >
                Featured
              </span>
            )}
          </div>
          <span className="font-[family-name:var(--font-instrument-serif)] text-[24px] leading-[1.2] font-normal mt-auto">
            {project.title.split("—")[0].trim()}
          </span>
        </div>
      )}

      {/* Meta */}
      <div className="flex flex-col gap-0.5">
        <p className="text-sm text-[#737373]">{project.category}</p>
        <h2 className="text-base font-normal text-[#212121] group-hover:text-[#737373] transition-colors">
          {highlight(project.title)}
        </h2>
      </div>
    </Link>
  );
}

export default function WorkList({ cases }: { cases: CaseStudy[] }) {
  const [active, setActive] = useState<WorkCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    let result = active === "All" ? cases : cases.filter((c) => c.workCategory === active);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter((c) =>
        c.title.toLowerCase().includes(q) || c.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [cases, active, query]);

  const featured = filtered.filter((c) => c.featured);
  const other = filtered.filter((c) => !c.featured);

  const globalColorIndex = (project: CaseStudy) =>
    cases.findIndex((c) => c.id === project.id);

  const pillActive = "bg-[#1C1C1C] text-[#F5F5F5] border-[#1C1C1C]";
  const pillIdle =
    "bg-transparent text-[#737373] border-[#E3E3E3] hover:border-[#737373] hover:text-[#212121]";

  return (
    <>
      {/* Single filter row: categories left, search right */}
      <div className="pt-10 pb-0">
        <div className="max-w-[1170px] mx-auto px-6 flex items-center justify-between gap-4">
          {/* Category pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setActive(value)}
                className={`text-sm px-4 py-2 rounded-full border transition-colors ${
                  active === value ? pillActive : pillIdle
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search input — pill style */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737373] pointer-events-none">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <circle cx="6.5" cy="6.5" r="5" stroke="#737373" strokeWidth="1.4"/>
                <path d="M10.5 10.5L13.5 13.5" stroke="#737373" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search project, tag"
              className="pl-10 pr-8 py-2.5 text-sm border border-[#E3E3E3] rounded-full bg-white text-[#212121] placeholder-[#B0B0B0] focus:outline-none focus:border-[#737373] transition-all w-56"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#212121] text-sm leading-none"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-24 text-center px-6">
          <p className="text-[#737373] text-sm">No projects match this filter.</p>
        </div>
      ) : (
        <>
          {featured.length > 0 && (
            <section className="pt-10 pb-12">
              <div className="max-w-[1170px] mx-auto px-6">
                <p className="text-sm text-[#737373] mb-6">Featured</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-[42px]">
                  {featured.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      query={query}
                      colorIndex={globalColorIndex(project)}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {other.length > 0 && (
            <section className="pt-4 pb-20 border-t border-[#E3E3E3]">
              <div className="max-w-[1170px] mx-auto px-6 pt-10">
                <p className="text-sm text-[#737373] mb-6">
                  {featured.length > 0 ? "All projects" : "Projects"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-[42px]">
                  {other.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      query={query}
                      colorIndex={globalColorIndex(project)}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
