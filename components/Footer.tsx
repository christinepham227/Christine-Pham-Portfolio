import ResumeButton from "@/components/ResumeButton";

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C]">
      <div className="max-w-[1170px] mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p className="text-sm text-[rgba(245,245,245,0.4)]">© 2026 Christine Pham</p>
        <div className="flex flex-wrap gap-6">
          <a
            href="https://www.linkedin.com/in/christine-pham-142062109/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#575757] hover:text-[#F5F5F5] no-underline transition-colors"
          >
            LinkedIn
          </a>
          <ResumeButton
            label="Resume (PDF)"
            className="text-sm text-[#575757] hover:text-[#F5F5F5] no-underline transition-colors bg-transparent border-0 cursor-pointer p-0"
          />
        </div>
      </div>
    </footer>
  );
}
