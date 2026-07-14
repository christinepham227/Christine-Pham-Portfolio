"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Thoughts", href: "/thoughts" },
];

export default function Nav() {
  const pathname = usePathname();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("/#")) return;
    const anchor = href.replace("/", "");
    if (pathname === "/") {
      e.preventDefault();
      const el = document.querySelector(anchor);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[rgba(244,243,238,0.85)] backdrop-blur-[14px] border-b border-[#E3E3E3]">
      <nav className="max-w-[1170px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand — circular mark + name */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[#212121] no-underline font-normal text-base"
        >
          <span className="w-7 h-7 rounded-full bg-[#1C1C1C] text-[#C8F542] inline-grid place-items-center font-bold text-base leading-none shrink-0">
            C
          </span>
          Christine Pham
        </Link>

        {/* Links + CTA */}
        <div className="flex items-center gap-8">
          <ul className="hidden sm:flex items-center gap-8 list-none m-0 p-0">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/work"
                  ? pathname === "/work"
                  : link.href === "/thoughts"
                  ? pathname === "/thoughts"
                  : false;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className={`text-sm no-underline transition-colors ${
                      isActive
                        ? "text-[#212121] underline underline-offset-4"
                        : "text-[#737373] hover:text-[#212121]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1C1C] text-[#F5F5F5] text-sm font-normal no-underline hover:bg-[#2d2d2d] transition-colors"
          >
            Let's Talk
          </Link>
        </div>
      </nav>
    </header>
  );
}
