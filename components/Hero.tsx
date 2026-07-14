export default function Hero() {
  return (
    <section className="max-w-[1170px] mx-auto px-6 pt-20 pb-16 flex flex-col sm:flex-row justify-between items-end gap-10">
      {/* Left: main copy */}
      <div className="max-w-[672px]">
        <p className="text-sm text-[#737373] mb-4">
          Product Design Leader · Ho Chi Minh City
        </p>
        {/* display-xxl: 72px / Instrument Serif / Regular */}
        <h1 className="font-[family-name:var(--font-instrument-serif)] text-[clamp(48px,5.4vw,72px)] text-[#212121] leading-[1.2] font-normal mb-8">
          Designing systems that make complex work feel simple.
        </h1>
      </div>

      {/* Right: summary */}
      <div className="max-w-[320px] w-full flex flex-col gap-3 sm:pb-1">
        <p className="text-[18px] text-[#737373] leading-[1.5]">
          10+ years building enterprise tools, automotive platforms, CRM systems,
          and AI-powered workflows — from research to shipped, across distributed teams.
        </p>
        <div className="flex flex-wrap gap-1.5 mt-1">
          {["Product Strategy", "UX Research", "Design Systems", "Team Leadership", "Enterprise SaaS"].map(
            (tag) => (
              <span
                key={tag}
                className="text-sm text-[#212121] bg-[#FAF9F4] border border-[#E3E3E3] rounded-full px-3 py-1"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
