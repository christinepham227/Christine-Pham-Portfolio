import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { thoughts } from "@/lib/thoughts";

export const metadata = {
  title: "Thoughts — Christine Pham",
  description: "Essays on enterprise UX, design leadership, and building products that work.",
};

export default function ThoughtsPage() {
  return (
    <main>
      <Nav />

      {/* Page header */}
      <div className="max-w-[900px] mx-auto px-6 pt-16 pb-10 border-b border-[#E3E3E3]">
        <p className="text-sm text-[#737373] mb-4">Writing</p>
        {/* display-xl: 60px / Instrument Serif / Regular */}
        <h1 className="font-[family-name:var(--font-instrument-serif)] text-[clamp(40px,4vw,60px)] text-[#212121] leading-[1.2] font-normal mb-4">
          Thoughts
        </h1>
        <p className="text-[18px] text-[#737373] leading-[1.5] max-w-lg">
          Essays on enterprise UX, designing for real constraints, and what I've learned leading design in complex environments.
        </p>
      </div>

      {/* Article list */}
      <section className="max-w-[900px] mx-auto px-6 py-12 pb-20">
        <div className="space-y-0">
          {thoughts.map((post) => (
            <article
              key={post.id}
              id={post.id}
              className="group py-8 border-b border-[#E3E3E3] last:border-0 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <p className="text-sm text-[#737373]">{post.date}</p>
                    <span className="text-[#E3E3E3]">·</span>
                    <p className="text-sm text-[#737373]">{post.readTime}</p>
                  </div>
                  <h2 className="text-base font-normal text-[#212121] group-hover:text-[#737373] transition-colors mb-3 leading-[1.5] max-w-xl">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#737373] leading-[1.5] max-w-xl">
                    {post.description}
                  </p>
                </div>
                <span className="text-[#E3E3E3] group-hover:text-[#212121] transition-colors mt-1 shrink-0 text-sm">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
