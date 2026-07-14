import Image from "next/image";
import Link from "next/link";
import { cases } from "@/lib/cases";
import ResumeButton from "@/components/ResumeButton";

const cardColors = [
  { bg: "#F0EDF4", text: "#7B2D5C" },
  { bg: "#0A1628", text: "#C8F542" },
  { bg: "#E8E4DC", text: "#212121" },
];

const marqueeItems = [
  "Product Design",
  "Design Systems",
  "UX Research",
  "Team Leadership",
  "Enterprise SaaS",
  "Automotive CRM",
  "AI Workflows",
  "Multi-market Design",
  "Stakeholder Alignment",
  "Design Operations",
];

export default function Work() {
  const featured = cases.filter((c) => c.featured).slice(0, 3);

  return (
    <>
      <section
        id="work"
        className="max-w-[1170px] mx-auto px-6 py-16 border-t border-[#E3E3E3]"
      >
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-[#737373]">Selected work</p>
          <Link
            href="/work"
            className="text-sm text-[#737373] hover:text-[#212121] transition-colors no-underline"
          >
            See all {cases.length} projects →
          </Link>
        </div>

        {/* 3-column card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => {
            const { bg, text } = cardColors[i % cardColors.length];
            return (
              <Link
                key={project.id}
                href={`/work/${project.id}`}
                className="group flex flex-col gap-3 no-underline cursor-pointer"
              >
                {project.images?.thumbnail ? (
                  <div className="rounded-2xl overflow-hidden relative h-[282px] transition-transform duration-200 group-hover:-translate-y-1">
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
                    className="rounded-2xl min-h-[282px] p-6 flex flex-col justify-center items-center text-center overflow-hidden transition-transform duration-200 group-hover:-translate-y-1"
                    style={{ background: bg, color: text }}
                  >
                    <span className="font-[family-name:var(--font-instrument-serif)] text-[24px] leading-[1.2] font-normal">
                      {project.title.split("—")[0].trim()}
                    </span>
                    <small
                      className="mt-2 text-sm font-normal"
                      style={{ color: text, opacity: 0.6 }}
                    >
                      {project.category}
                    </small>
                  </div>
                )}
                {/* Meta: title only — no description */}
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm text-[#737373]">{project.category}</p>
                  <h3 className="text-base font-normal text-[#212121]">{project.title}</h3>
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA band — lime accent (#C8F542), dark ink text */}
        <div className="bg-[#C8F542] rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 px-10 py-16 mt-12">
          <div>
            <p className="text-sm text-[#737373] mb-2">Open to new opportunities</p>
            {/* display-lg: 48px / Instrument Serif */}
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-[48px] text-[#1C1C1C] leading-[1.2] font-normal">
              Let's build something great together.
            </h2>
          </div>
          <div className="flex gap-3 shrink-0">
            {/* button-primary on lime: dark bg */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-[15px] rounded-full bg-[#1C1C1C] text-[#F5F5F5] text-base font-normal no-underline hover:bg-[#2d2d2d] transition-colors leading-[1.4]"
            >
              Let's Talk
            </Link>
            <ResumeButton
              label="Resume →"
              className="inline-flex items-center gap-2 px-6 py-[15px] rounded-full bg-white text-[#212121] text-base font-normal no-underline hover:bg-[#F5F5F5] transition-colors leading-[1.4] cursor-pointer border-0"
            />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-t border-[#E3E3E3] overflow-hidden py-5">
        <div className="flex gap-10 items-center whitespace-nowrap text-sm text-[#737373] marquee-animate">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              {item}
              <span className="text-[#C8F542]">·</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
