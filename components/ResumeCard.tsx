"use client";

import { useState } from "react";

export default function ResumeCard() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full bg-white border border-[#E3E3E3] rounded-2xl px-6 py-5 flex items-center gap-4 hover:border-[#737373] transition-colors group cursor-pointer text-left"
      >
        <div className="w-9 h-9 rounded-xl bg-[#F4F3EE] flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <rect x="4" y="2" width="12" height="16" rx="2" stroke="#737373" strokeWidth="1.5" />
            <path d="M7 7h6M7 10h6M7 13h4" stroke="#737373" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className="flex-1">
          <p className="text-[10px] text-[#737373] uppercase tracking-widest mb-0.5">Resume</p>
          <p className="text-sm text-[#212121] group-hover:text-[#737373] transition-colors">Download</p>
        </div>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#737373] shrink-0">
          <path d="M2.5 11.5L11.5 2.5M11.5 2.5H6M11.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="bg-white rounded-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E3E3E3] shrink-0">
              <div>
                <p className="text-base text-[#212121]">Christine Pham</p>
                <p className="text-sm text-[#737373]">Product Design Leader — CV 2026</p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/2026-cv-product-ds.pdf"
                  download="Christine-Pham-CV-2026.pdf"
                  className="inline-flex items-center gap-2 px-5 py-[10px] rounded-full bg-[#1C1C1C] text-[#F5F5F5] text-sm font-normal no-underline hover:bg-[#2d2d2d] transition-colors"
                >
                  Download
                </a>
                <button
                  onClick={() => setOpen(false)}
                  className="px-5 py-[10px] rounded-full border border-[#E3E3E3] text-sm text-[#737373] hover:text-[#212121] hover:border-[#737373] transition-colors"
                >
                  Close ×
                </button>
              </div>
            </div>
            <iframe
              src="/2026-cv-product-ds.pdf"
              title="Christine Pham — CV 2026"
              className="flex-1 w-full border-0"
            />
          </div>
        </div>
      )}
    </>
  );
}
