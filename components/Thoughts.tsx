import Link from "next/link";
import { thoughts } from "@/lib/thoughts";

export default function Thoughts() {
  const preview = thoughts.slice(0, 3);

  return (
    <section
      id="thoughts"
      className="max-w-[1170px] mx-auto px-6 py-16 border-t border-[#E3E3E3]"
    >
      <div className="flex items-center justify-between mb-8">
        <p className="text-sm text-[#737373]">Thoughts</p>
        <Link
          href="/thoughts"
          className="text-sm text-[#737373] hover:text-[#212121] transition-colors no-underline"
        >
          Read all {thoughts.length} posts →
        </Link>
      </div>

      <div>
        {preview.map((post) => (
          <Link
            key={post.id}
            href={`/thoughts#${post.id}`}
            className="group flex items-start justify-between gap-4 py-7 border-b border-[#E3E3E3] last:border-0 no-underline"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <p className="text-sm text-[#737373]">{post.date}</p>
                <span className="text-sm text-[#E3E3E3]">·</span>
                <p className="text-sm text-[#737373]">{post.readTime}</p>
              </div>
              <h3 className="text-base font-normal text-[#212121] group-hover:text-[#737373] transition-colors mb-2 leading-[1.4] max-w-xl">
                {post.title}
              </h3>
              <p className="text-sm text-[#737373] leading-[1.5] max-w-xl">
                {post.description}
              </p>
            </div>
            <span className="text-[#E3E3E3] group-hover:text-[#212121] transition-colors mt-5 shrink-0">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
