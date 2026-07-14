import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AICaseStudyView from "@/components/AICaseStudyView";
import { cases, getCaseStudy } from "@/lib/cases";

export async function generateStaticParams() {
  return cases.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Christine Pham`,
    description: cs.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const currentIndex = cases.findIndex((c) => c.id === slug);
  const next = cases[currentIndex + 1] ?? null;
  const prev = cases[currentIndex - 1] ?? null;

  if (cs.workCategory === "AI Campaign Studio") {
    return (
      <>
        <Nav />
        <AICaseStudyView cs={cs} prev={prev} next={next} />
        <Footer />
      </>
    );
  }

  return (
    <main>
      <Nav />

      {/* Hero */}
      <section className="pt-16 pb-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm text-[#737373] hover:text-[#212121] transition-colors mb-10 group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
            All work
          </Link>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-sm text-[#212121] border border-[#E3E3E3] bg-[#FAF9F4] rounded-full px-3 py-1">
              {cs.category}
            </span>
            <span className="text-sm text-[#737373] border border-[#E3E3E3] bg-[#FAF9F4] rounded-full px-3 py-1">
              {cs.year}
            </span>
            <span className="text-sm text-[#737373] border border-[#E3E3E3] bg-[#FAF9F4] rounded-full px-3 py-1">
              {cs.status}
            </span>
          </div>

          {/* display-xxl: Instrument Serif 72px / Regular */}
          <h1 className="font-[family-name:var(--font-instrument-serif)] text-[clamp(40px,5vw,72px)] text-[#212121] leading-[1.2] font-normal mb-6 max-w-3xl">
            {cs.title}
          </h1>
          <p className="text-[18px] text-[#737373] max-w-2xl leading-[1.5]">
            {cs.tagline}
          </p>

          {/* Metadata strip */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-t border-[#E3E3E3]">
            {[
              { label: "Role", value: cs.role },
              { label: "Timeline", value: cs.timeline },
              { label: "Team", value: cs.team },
              { label: "Industry", value: cs.industry },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-sm text-[#737373] mb-1">{item.label}</p>
                <p className="text-sm text-[#212121] leading-snug">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto grid sm:grid-cols-4 gap-8">
          <div>
            <p className="text-sm text-[#737373]">Challenge</p>
          </div>
          <div className="sm:col-span-3">
            <p className="text-[17px] text-[#212121] leading-[1.5]">{cs.challenge}</p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto grid sm:grid-cols-4 gap-8">
          <div>
            <p className="text-sm text-[#737373]">Research &amp; process</p>
          </div>
          <div className="sm:col-span-3">
            <ul className="space-y-3">
              {cs.process.map((step, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="text-sm text-[#737373] font-mono mt-0.5 shrink-0 w-6">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] text-[#737373] leading-[1.5]">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <div className="grid sm:grid-cols-4 gap-8 mb-10">
            <div>
              <p className="text-sm text-[#737373]">Key insights</p>
            </div>
            <div className="sm:col-span-3">
              <p className="text-sm text-[#737373]">
                What the research revealed that shaped every design decision.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {cs.insights.map((insight, i) => (
              <div
                key={i}
                className="bg-white border border-[#E3E3E3] rounded-2xl p-6 sm:p-8"
              >
                <div className="flex gap-5 items-start">
                  <span className="text-2xl text-[#E3E3E3] font-mono leading-none shrink-0 mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-normal text-[#212121] mb-2 leading-[1.5]">
                      {insight.title}
                    </h3>
                    <p className="text-sm text-[#737373] leading-[1.5]">{insight.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <div className="grid sm:grid-cols-4 gap-8 mb-10">
            <div>
              <p className="text-sm text-[#737373]">Solutions</p>
            </div>
            <div className="sm:col-span-3">
              <p className="text-sm text-[#737373]">
                How the insights translated into design decisions.
              </p>
            </div>
          </div>

          <div className="space-y-0">
            {cs.solutions.map((solution, i) => (
              <div
                key={i}
                className="py-7 border-b border-[#E3E3E3] last:border-0 grid sm:grid-cols-4 gap-6"
              >
                <div>
                  <span className="text-sm font-mono text-[#737373]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="sm:col-span-3">
                  <h3 className="text-base font-normal text-[#212121] mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-[#737373] leading-[1.5]">
                    {solution.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto">
          <p className="text-sm text-[#737373] mb-10">Outcome</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
            {cs.metrics.map((metric, i) => (
              <div
                key={i}
                className="bg-white border border-[#E3E3E3] rounded-2xl p-6 hover:-translate-y-0.5 transition-transform duration-200"
              >
                {/* display-md: Instrument Serif 40px */}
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

          {cs.quote && (
            <blockquote className="border-l-2 border-[#1C1C1C] pl-6 py-2">
              <p className="text-[18px] text-[#212121] leading-[1.5] italic mb-3">
                &ldquo;{cs.quote.text}&rdquo;
              </p>
              <p className="text-sm text-[#737373]">— {cs.quote.attribution}</p>
            </blockquote>
          )}
        </div>
      </section>

      {/* Reflection */}
      <section className="py-16 px-6 border-b border-[#E3E3E3]">
        <div className="max-w-[900px] mx-auto grid sm:grid-cols-4 gap-8">
          <div>
            <p className="text-sm text-[#737373]">Reflection</p>
          </div>
          <div className="sm:col-span-3">
            <ul className="space-y-4">
              {cs.reflection.map((point, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="text-[#C8F542] mt-1.5 shrink-0 text-xs">◆</span>
                  <p className="text-[15px] text-[#737373] leading-[1.5]">{point}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next / Prev navigation */}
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

      <Footer />
    </main>
  );
}
