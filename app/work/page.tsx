import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WorkList from "@/components/WorkList";
import { cases } from "@/lib/cases";

export const metadata = {
  title: "Work — Christine Pham",
  description: "Selected case studies in enterprise UX, automotive platforms, and AI tools.",
};

export default function WorkPage() {
  return (
    <main>
      <Nav />

      <div className="max-w-[1170px] mx-auto px-6 pt-16 pb-10 border-b border-[#E3E3E3]">
        {/* Section label: body-sm-strong, subtitle, sentence-case */}
        <p className="text-sm text-[#737373] mb-4">Selected work</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            {/* display-xl: 60px / Regular / 1.2 */}
            <h1 className="font-[family-name:var(--font-instrument-serif)] text-[clamp(36px,4vw,60px)] text-[#212121] leading-[1.2] font-normal mb-4">
              {cases.length} Projects
            </h1>
            {/* body-lg: 18px / 1.5, subtitle */}
            <p className="text-[18px] text-[#737373] leading-[1.5] max-w-lg">
              Enterprise tools, CRM platforms, automotive operations, BI dashboards,
              and AI workflows — each built around a real constraint and measured
              against real outcomes.
            </p>
          </div>
        </div>
      </div>

      <WorkList cases={cases} />

      <Footer />
    </main>
  );
}
