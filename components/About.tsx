const achievements = [
  "$120M+ revenue attributed to CBS teleservice design",
  "265 BMW & MINI dealerships across 4 live markets",
  "40% reduction in redundant design work via design system",
  "17 automated CRM journeys live across AU, NZ, ID, SG",
];

export default function About() {
  return (
    <section
      id="about"
      className="max-w-[1170px] mx-auto px-6 py-16 border-t border-[#E3E3E3]"
    >
      {/* Section label: body-sm-strong, subtitle, sentence-case, no letter-spacing */}
      <p className="text-sm text-[#737373] mb-12">About</p>

      <div className="flex flex-col lg:flex-row gap-14 items-start">
        {/* Left: bio */}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-[#737373] mb-1.5">Product Design Leader</p>
          {/* display-md: 32px / Regular / 1.2 */}
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-[32px] font-normal text-[#212121] leading-[1.2] mb-5">
            Christine Pham
          </h2>
          {/* body-lg: 18px / 1.5 */}
          <p className="text-[18px] text-[#212121] leading-[1.5] mb-4 max-w-[480px]">
            I bridge strategy and execution — designing and scaling products across SaaS,
            CRM, automotive, finance, and enterprise platforms for distributed global teams.
          </p>
          {/* body-md: 16px / 1.5, subtitle color */}
          <p className="text-base text-[#737373] leading-[1.5] mb-4 max-w-[480px]">
            My strength is translating business objectives into measurable product outcomes
            through discovery, research, design systems, and cross-functional collaboration.
            I care about building tools that field workers, operators, and customers actually
            want to use.
          </p>
          <p className="text-base text-[#737373] leading-[1.5] max-w-[480px]">
            I've introduced AI-assisted workflows into design operations and built scalable
            frameworks for distributed teams across global offices.
          </p>

          <div className="flex flex-wrap gap-5 mt-7">
            <span className="text-sm text-[#737373]">📍 Ho Chi Minh City · Open to remote</span>
            <span className="text-sm text-[#737373]">🌐 Vietnamese (Native) · English (Fluent)</span>
          </div>
        </div>

        {/* Right: stat cards — polarity-flip pattern (dark, white, white) */}
        <div className="w-full lg:w-[360px] shrink-0 flex flex-col gap-3">
          {/* Dark band card — primary stat, on-dark text */}
          <div className="rounded-2xl bg-[#1C1C1C] px-7 py-6">
            <span className="block font-[family-name:var(--font-instrument-serif)] text-[64px] font-normal leading-none text-[#F5F5F5]">
              10+
            </span>
            <span className="block text-sm text-[rgba(245,245,245,0.5)] mt-2">
              Years of experience
            </span>
          </div>

          {/* Row of two white cards */}
          <div className="flex gap-3">
            <div className="flex-1 rounded-2xl bg-white border border-[#E3E3E3] px-7 py-6">
              <span className="block font-[family-name:var(--font-instrument-serif)] text-[32px] font-normal leading-none text-[#212121]">
                4+
              </span>
              <span className="block text-sm text-[#737373] mt-2">Live markets</span>
            </div>
            <div className="flex-1 rounded-2xl bg-[#C8F542] border border-[#C8F542] px-7 py-6">
              <span className="block font-[family-name:var(--font-instrument-serif)] text-[32px] font-normal leading-none text-[#1C1C1C]">
                20+
              </span>
              <span className="block text-sm text-[#1C1C1C] opacity-60 mt-2">Products shipped</span>
            </div>
          </div>

          {/* Achievements panel — card-content: white, flat, radius 12 */}
          <div className="border border-[#E3E3E3] rounded-2xl px-6 py-5 bg-white">
            <p className="text-sm text-[#737373] mb-3.5">Key achievements</p>
            <ul className="flex flex-col gap-2.5 list-none m-0 p-0">
              {achievements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#737373] leading-[1.5]"
                >
                  {/* Lime accent dot — small, < 10% coverage */}
                  <span className="mt-[7px] shrink-0 w-[5px] h-[5px] rounded-full bg-[#C8F542] block" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
