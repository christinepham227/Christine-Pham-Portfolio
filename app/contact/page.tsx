import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ResumeCard from "@/components/ResumeCard";

const topics = [
  "Product Strategy",
  "Design Leadership",
  "Enterprise SaaS",
  "AI-powered Design",
  "Design Operations",
  "Team Building",
];

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="max-w-[1170px] mx-auto px-6 pt-20 pb-24">
        {/* Header */}
        <p className="text-sm text-[#737373] mb-6">Contact</p>
        <h1 className="font-[family-name:var(--font-instrument-serif)] text-[clamp(40px,5vw,72px)] text-[#212121] leading-[1.15] font-normal mb-6 max-w-2xl">
          Let's build products<br />
          that <em>people love.</em>
        </h1>
        <p className="text-base text-[#737373] leading-[1.6] max-w-[520px] mb-16">
          I'm always interested in discussing product strategy, design leadership,
          enterprise SaaS, and AI-powered design workflows. Whether you're hiring
          a Design Manager, looking for a Product Design Lead, or exploring a new
          collaboration, I'd love to hear from you.
        </p>

        {/* Cards row */}
        <div className="flex flex-col lg:flex-row gap-4 mb-16">
          {/* Left: lime email card */}
          <a
            href="https://mail.google.com/mail/?view=cm&to=phamthuytrinh88@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#C8F542] rounded-3xl p-10 flex flex-col justify-between min-h-[240px] no-underline group"
          >
            {/* Email icon */}
            <div className="w-10 h-10 rounded-full bg-[rgba(0,0,0,0.08)] flex items-center justify-center text-[#1C1C1C]">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="4" width="16" height="12" rx="2" stroke="#1C1C1C" strokeWidth="1.5"/>
                <path d="M2 7l8 5 8-5" stroke="#1C1C1C" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>

            <div>
              <p className="font-[family-name:var(--font-instrument-serif)] text-[40px] text-[#1C1C1C] leading-[1.1] font-normal mb-3 group-hover:opacity-80 transition-opacity">
                Let's Talk →
              </p>
              <p className="text-sm text-[#1C1C1C] opacity-60">phamthuytrinh88@gmail.com</p>
            </div>
          </a>

          {/* Right: info cards */}
          <div className="flex flex-col gap-3 lg:w-[380px] shrink-0">
            {/* Location */}
            <div className="bg-white border border-[#E3E3E3] rounded-2xl px-6 py-5 flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl bg-[#F4F3EE] flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2C7.24 2 5 4.24 5 7c0 4.25 5 11 5 11s5-6.75 5-11c0-2.76-2.24-5-5-5z" stroke="#737373" strokeWidth="1.5"/>
                  <circle cx="10" cy="7" r="1.5" stroke="#737373" strokeWidth="1.5"/>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-[#737373] uppercase tracking-widest mb-0.5">Location</p>
                <p className="text-sm text-[#212121]">Ho Chi Minh City, Vietnam <span className="text-[#737373]">· GMT+7</span></p>
              </div>
            </div>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/christine-pham-142062109/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-[#E3E3E3] rounded-2xl px-6 py-5 flex items-center gap-4 no-underline group hover:border-[#737373] transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F4F3EE] flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <rect x="2" y="2" width="16" height="16" rx="3" stroke="#737373" strokeWidth="1.5"/>
                  <path d="M6 9v5M6 6.5v.5M10 14v-3c0-1.1.9-2 2-2s2 .9 2 2v3M10 9v5" stroke="#737373" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-[#737373] uppercase tracking-widest mb-0.5">LinkedIn</p>
                <p className="text-sm text-[#212121] group-hover:text-[#737373] transition-colors">/in/christine-pham</p>
              </div>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#737373] shrink-0">
                <path d="M2.5 11.5L11.5 2.5M11.5 2.5H6M11.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            {/* Resume */}
            <ResumeCard />
          </div>
        </div>

        {/* Topics */}
        <div className="border-t border-[#E3E3E3] pt-10">
          <p className="text-[10px] text-[#737373] uppercase tracking-widest mb-5">Topics I'm happy to discuss</p>
          <div className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <span
                key={t}
                className="text-sm text-[#212121] border border-[#E3E3E3] bg-white rounded-full px-4 py-2"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="border-t border-[#E3E3E3] mt-16 pt-16">
          <p className="font-[family-name:var(--font-instrument-serif)] text-[clamp(24px,3vw,40px)] text-[#777777] leading-[1.3] font-normal italic">
            "The best design work starts with a good conversation."
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
