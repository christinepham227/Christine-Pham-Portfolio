import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/cases";

function SectionHeader({
  number,
  label,
  headline,
}: {
  number: string;
  label: string;
  headline?: string;
}) {
  return (
    <div className="mb-8">
      <p className="text-sm text-[#737373]">
        <span className="font-[family-name:var(--font-instrument-serif)]">{number}</span> — {label}
      </p>
      {headline && (
        <h2 className="font-[family-name:var(--font-instrument-serif)] text-[32px] font-normal text-[#212121] leading-[1.2] mt-2">
          {headline}
        </h2>
      )}
    </div>
  );
}

function MiniLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-[#737373] mb-2">{children}</p>;
}

function SectionImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative mt-8 rounded-2xl overflow-hidden aspect-[16/9]">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 900px) 100vw, 900px"
      />
    </div>
  );
}

export default function AICaseStudyView({
  cs,
  prev,
  next,
}: {
  cs: CaseStudy;
  prev: CaseStudy | null;
  next: CaseStudy | null;
}) {
  const auraHeadline = cs.modelDirection?.aura
    ? cs.modelDirection.aura.split(".").slice(0, 2).join(".") + "."
    : undefined;

  return (
    <main>
      {/* ── Hero ── */}
      <section className="pt-16 pb-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm text-[#737373] hover:text-[#212121] transition-colors mb-10 group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
            Back to work
          </Link>

          <p className="text-sm text-[#737373] mb-6">Portfolio Case Study · AI Studio</p>

          {/* display-xxl: Instrument Serif */}
          <h1 className="font-[family-name:var(--font-instrument-serif)] text-[clamp(40px,5vw,72px)] text-[#212121] leading-[1.2] font-normal mb-6 max-w-2xl">
            {cs.title} —<br />
            <em>{cs.bigIdea}</em>
          </h1>

          <p className="text-[18px] text-[#737373] max-w-xl leading-[1.5]">{cs.tagline}</p>

          {/* Meta strip — Project / Category / Campaign / Deliverables */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-t border-[#E3E3E3]">
            <div>
              <MiniLabel>Project</MiniLabel>
              <p className="text-sm text-[#212121]">{cs.title}</p>
            </div>
            <div>
              <MiniLabel>Category</MiniLabel>
              <p className="text-sm text-[#212121]">{cs.scope ?? cs.workCategory}</p>
            </div>
            <div>
              <MiniLabel>Campaign</MiniLabel>
              <p className="text-sm text-[#212121]">{cs.bigIdea}</p>
            </div>
            <div>
              <MiniLabel>Deliverables</MiniLabel>
              <p className="text-sm text-[#212121]">
                {cs.outcomeDeliverables
                  ? cs.outcomeDeliverables.slice(0, 3).join(" · ")
                  : cs.category}
              </p>
            </div>
          </div>

          {/* Hero image */}
          {cs.images?.hero && (
            <SectionImage src={cs.images.hero} alt={`${cs.title} hero`} priority />
          )}
        </div>
      </section>

      {/* ── 01 Brand Platform ── */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <SectionHeader
            number="01"
            label="Brand platform"
            headline={cs.strategicDirection}
          />

          <p className="text-[17px] text-[#212121] leading-[1.5] mb-8 max-w-2xl">
            {cs.challenge}
          </p>

          {/* Audience + Opportunity cards */}
          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            {cs.audience && (
              <div className="bg-white border border-[#E3E3E3] rounded-2xl p-6">
                <MiniLabel>Target audience</MiniLabel>
                <p className="text-sm text-[#212121] leading-[1.5]">{cs.audience}</p>
              </div>
            )}
            {cs.opportunity && (
              <div className="bg-white border border-[#E3E3E3] rounded-2xl p-6">
                <MiniLabel>Opportunity</MiniLabel>
                <p className="text-sm text-[#212121] leading-[1.5]">{cs.opportunity}</p>
              </div>
            )}
          </div>

          {/* Brand attributes mini row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Industry", value: cs.industry },
              { label: "Campaign", value: cs.bigIdea },
              { label: "Timeline", value: cs.timeline },
              { label: "Role", value: cs.role },
            ].map((item) => (
              <div
                key={item.label}
                className="border border-[#E3E3E3] rounded-xl p-4 bg-[#FAF9F4]"
              >
                <p className="text-xs text-[#737373] mb-1">{item.label}</p>
                <p className="text-sm text-[#212121] leading-snug">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Color palette */}
          {cs.designSystem?.visualIdentity.color && (
            <div className="mt-6 border-t border-[#E3E3E3] pt-6">
              <MiniLabel>Color palette</MiniLabel>
              <p className="text-sm text-[#212121]">{cs.designSystem.visualIdentity.color}</p>
            </div>
          )}

          {/* Brand image */}
          {cs.images?.brand && (
            <SectionImage src={cs.images.brand} alt="Brand overview" />
          )}
        </div>
      </section>

      {/* ── 02 Model Direction ── */}
      {cs.modelDirection && (
        <section className="py-16 px-6 border-b border-[#E3E3E3]">
          <div className="max-w-[900px] mx-auto">
            <SectionHeader
              number="02"
              label="Model direction"
              headline={auraHeadline}
            />

            {/* Model brief card */}
            <div className="bg-white border border-[#E3E3E3] rounded-2xl p-6 mb-6">
              <div className="grid sm:grid-cols-2 gap-x-12 gap-y-5">
                {cs.modelDirection.name && (
                  <div>
                    <MiniLabel>Name</MiniLabel>
                    <p className="text-base text-[#212121]">{cs.modelDirection.name}</p>
                  </div>
                )}
                {cs.modelDirection.age && (
                  <div>
                    <MiniLabel>Age</MiniLabel>
                    <p className="text-base text-[#212121]">{cs.modelDirection.age}</p>
                  </div>
                )}
                {cs.modelDirection.look && (
                  <div className="sm:col-span-2">
                    <MiniLabel>Look & features</MiniLabel>
                    <p className="text-sm text-[#737373] leading-[1.5]">
                      {cs.modelDirection.look}
                    </p>
                  </div>
                )}
                {cs.modelDirection.aura && (
                  <div className="sm:col-span-2">
                    <MiniLabel>Aura</MiniLabel>
                    <p className="text-sm text-[#737373] leading-[1.5]">
                      {cs.modelDirection.aura}
                    </p>
                  </div>
                )}
                {cs.modelDirection.fashionIdentity && (
                  <div className="sm:col-span-2">
                    <MiniLabel>Fashion identity</MiniLabel>
                    <p className="text-sm text-[#737373] leading-[1.5]">
                      {cs.modelDirection.fashionIdentity}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {cs.images?.model && (
              <SectionImage src={cs.images.model} alt="Model direction reference" />
            )}

            {/* AI workflow steps */}
            <div>
              <p className="text-sm text-[#737373] mb-4">AI workflow</p>
              <div className="grid sm:grid-cols-4 gap-4">
                {[
                  { step: "01", label: "Brief", desc: "Define look, age, aura, and fashion identity" },
                  { step: "02", label: "Generate", desc: "Produce reference faces using AI studio tools" },
                  { step: "03", label: "Select", desc: "Choose the frame that matches brand direction" },
                  { step: "04", label: "Apply", desc: "Integrate into campaign compositions" },
                ].map((w) => (
                  <div
                    key={w.step}
                    className="bg-white border border-[#E3E3E3] rounded-xl p-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-[#737373]">{w.step}</span>
                      <p className="text-sm text-[#212121]">{w.label}</p>
                    </div>
                    <p className="text-xs text-[#737373] leading-[1.5]">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 03 Campaign Concept ── */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <SectionHeader
            number="03"
            label="Campaign concept"
            headline="Mood board direction."
          />

          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div>
              <MiniLabel>Big idea</MiniLabel>
              <p className="font-[family-name:var(--font-instrument-serif)] text-[40px] text-[#212121] leading-[1.2] font-normal mt-1">
                {cs.bigIdea}
              </p>
            </div>
            <div className="flex flex-col justify-end">
              <MiniLabel>Creative direction</MiniLabel>
              <p className="text-[15px] text-[#737373] leading-[1.5]">
                {cs.creativeDirection}
              </p>
            </div>
          </div>

          {cs.goals && cs.goals.length > 0 && (
            <div className="bg-white border border-[#E3E3E3] rounded-2xl p-6">
              <MiniLabel>Goals</MiniLabel>
              <ul className="space-y-3 mt-2">
                {cs.goals.map((g, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-sm font-mono text-[#737373] shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-[#737373] leading-[1.5]">{g}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Campaign moodboard image */}
          {cs.images?.campaign?.[0] && (
            <SectionImage src={cs.images.campaign[0]} alt="Campaign moodboard" />
          )}
        </div>
      </section>

      {/* ── 04 Design System ── */}
      {cs.designSystem && (
        <section className="py-16 px-6 border-b border-[#E3E3E3]">
          <div className="max-w-[900px] mx-auto">
            <SectionHeader
              number="04"
              label="Design system"
              headline="Visual identity."
            />

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E3E3E3] rounded-2xl p-6">
                <MiniLabel>Visual identity</MiniLabel>
                <div className="space-y-4 mt-2">
                  {Object.entries(cs.designSystem.visualIdentity)
                    .filter(([, v]) => v)
                    .map(([key, value]) => (
                      <div key={key}>
                        <p className="text-xs text-[#737373] capitalize mb-1">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </p>
                        <p className="text-sm text-[#212121] leading-snug">{value}</p>
                      </div>
                    ))}
                </div>
              </div>

              <div className="bg-white border border-[#E3E3E3] rounded-2xl p-6">
                <MiniLabel>Applications</MiniLabel>
                <ul className="space-y-2 mt-2">
                  {cs.designSystem.applications.map((app, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-[#C8F542] shrink-0 mt-1.5 text-xs">◆</span>
                      <p className="text-sm text-[#737373] leading-[1.5]">{app}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 05 AI Studio Campaign ── */}
      {cs.production && (
        <section className="py-16 px-6 border-b border-[#E3E3E3]">
          <div className="max-w-[900px] mx-auto">
            <SectionHeader
              number="05"
              label="AI Studio campaign"
              headline="Campaign built without a shoot day."
            />

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="border border-[#E3E3E3] rounded-2xl p-6">
                <MiniLabel>Human</MiniLabel>
                <div className="flex flex-wrap gap-2 mt-2">
                  {cs.production.human.map((h) => (
                    <span
                      key={h}
                      className="text-sm text-[#212121] border border-[#E3E3E3] bg-[#FAF9F4] rounded-full px-3 py-1"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border border-[#E3E3E3] bg-[#1C1C1C] rounded-2xl p-6">
                <MiniLabel>
                  <span className="text-[rgba(245,245,245,0.5)]">AI tools</span>
                </MiniLabel>
                <div className="flex flex-wrap gap-2 mt-2">
                  {cs.production.ai.map((a) => (
                    <span
                      key={a}
                      className="text-sm text-[#F5F5F5] border border-[#575757] bg-[#2d2d2d] rounded-full px-3 py-1"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {cs.process && cs.process.length > 0 && (
              <div className="mb-8">
                <MiniLabel>Process</MiniLabel>
                <ul className="space-y-3 mt-2">
                  {cs.process.map((step, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-sm font-mono text-[#737373] shrink-0 mt-0.5 w-6">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm text-[#737373] leading-[1.5]">{step}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="text-sm text-[#737373]">Human strategy × AI production</p>

            {/* Campaign grid image */}
            {cs.images?.campaign?.[1] && (
              <SectionImage src={cs.images.campaign[1]} alt="AI studio campaign imagery" />
            )}
          </div>
        </section>
      )}

      {/* ── 06 Product Showcase / Outcome ── */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <SectionHeader
            number="06"
            label="Outcome"
            headline="The product speaks for itself."
          />

          {/* Product image — full width at top of section */}
          {cs.images?.product && (
            <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-8">
              <Image
                src={cs.images.product}
                alt="Product showcase"
                fill
                className="object-cover"
                sizes="(max-width: 900px) 100vw, 900px"
              />
            </div>
          )}

          {/* Deliverables */}
          {cs.outcomeDeliverables && (
            <div className="mb-8">
              <MiniLabel>Deliverables</MiniLabel>
              <div className="grid sm:grid-cols-2 gap-4 mt-2">
                {cs.outcomeDeliverables.map((d, i) => (
                  <div
                    key={i}
                    className="border border-[#E3E3E3] rounded-xl p-4 bg-white"
                  >
                    <div className="flex gap-3 items-start">
                      <span className="text-sm font-mono text-[#737373] shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm text-[#212121] leading-[1.5]">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Metrics */}
          {cs.metrics && cs.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {cs.metrics.map((metric, i) => (
                <div
                  key={i}
                  className="bg-white border border-[#E3E3E3] rounded-2xl p-6"
                >
                  <p className="font-[family-name:var(--font-instrument-serif)] text-[40px] text-[#212121] leading-[1.2] mb-1">
                    {metric.value}
                  </p>
                  <p className="text-sm text-[#212121] mb-0.5">{metric.label}</p>
                  {metric.context && (
                    <p className="text-sm text-[#737373]">{metric.context}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Impact */}
          <div className="border-t border-[#E3E3E3] pt-6">
            <MiniLabel>Impact</MiniLabel>
            <p className="text-[17px] text-[#212121] leading-[1.5]">{cs.impact}</p>
          </div>

          {/* Reflection */}
          {cs.reflection && cs.reflection.length > 0 && (
            <div className="mt-8">
              <MiniLabel>Reflection</MiniLabel>
              <ul className="space-y-3 mt-2">
                {cs.reflection.map((point, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-[#C8F542] mt-1.5 shrink-0 text-xs">◆</span>
                    <p className="text-sm text-[#737373] leading-[1.5]">{point}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Tags */}
      <section className="py-10 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <div className="flex flex-wrap gap-2">
            {cs.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm text-[#212121] border border-[#E3E3E3] bg-[#FAF9F4] rounded-full px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="px-6 py-10">
        <div className="max-w-[900px] mx-auto">
          <div className="bg-[#C8F542] rounded-3xl px-8 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="font-[family-name:var(--font-instrument-serif)] text-[32px] text-[#1C1C1C] leading-[1.2] font-normal">
              Like this kind of work?<br />Let&rsquo;s build something together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-[15px] rounded-full bg-[#1C1C1C] text-[#F5F5F5] text-base font-normal no-underline hover:bg-[#2d2d2d] transition-colors shrink-0 leading-[1.4]"
            >
              Let's Talk
            </Link>
          </div>
        </div>
      </section>

      {/* Prev / Next */}
      <section className="py-16 px-6">
        <div className="max-w-[900px] mx-auto flex justify-between gap-4">
          {prev ? (
            <Link
              href={`/work/${prev.id}`}
              className="group flex-1 bg-white border border-[#E3E3E3] rounded-2xl p-6 hover:border-[#737373] hover:-translate-y-0.5 transition-all duration-200"
            >
              <p className="text-sm text-[#737373] mb-2">← Previous</p>
              <p className="text-base text-[#212121] group-hover:text-[#737373] transition-colors">
                {prev.title}
              </p>
              <p className="text-sm text-[#737373] mt-1">{prev.category}</p>
            </Link>
          ) : (
            <div className="flex-1" />
          )}
          {next ? (
            <Link
              href={`/work/${next.id}`}
              className="group flex-1 bg-white border border-[#E3E3E3] rounded-2xl p-6 hover:border-[#737373] hover:-translate-y-0.5 transition-all duration-200 text-right"
            >
              <p className="text-sm text-[#737373] mb-2">Next →</p>
              <p className="text-base text-[#212121] group-hover:text-[#737373] transition-colors">
                {next.title}
              </p>
              <p className="text-sm text-[#737373] mt-1">{next.category}</p>
            </Link>
          ) : (
            <div className="flex-1" />
          )}
        </div>
      </section>
    </main>
  );
}
