"use client";

import { useState } from "react";

export default function ResumeButton({
  label = "View resume",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className={className}>
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="bg-white rounded-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            {/* Modal header */}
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

            {/* PDF viewer */}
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
