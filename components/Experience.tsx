const roles = [
  {
    title: "Design Manager",
    company: "Silicon Stack Australia",
    period: "2021 — Present",
    bullets: [
      "Lead product and design initiatives across automotive SaaS, CRM, finance, and enterprise solutions",
      "Established scalable design frameworks supporting distributed teams across global offices",
      "Built design governance processes, quality standards, and collaboration workflows",
      "Partner closely with product managers, engineers, and stakeholders to align user needs with business goals",
      "Drive design system adoption and operational efficiency across multiple product streams",
    ],
  },
  {
    title: "Design Lead",
    company: "Purple Digital Agency",
    period: "2019 — 2021",
    bullets: [
      "Led discovery workshops, stakeholder interviews, and research activities",
      "Applied Double Diamond methodology to define product opportunities and validate solutions",
      "Established design QA and review processes to improve consistency and reduce rework",
      "Created developer handoff standards and scalable design documentation",
    ],
  },
  {
    title: "Product Design",
    company: "Vinad Media — Creative Digital Media Group",
    period: "2018 — 2019",
    bullets: [
      "Conducted user research, usability testing, and journey mapping for e-commerce products",
      "Created high-fidelity prototypes and validated concepts before development",
      "Facilitated cross-functional collaboration between business, design, and engineering teams",
    ],
  },
  {
    title: "UX / UI Design",
    company: "Gianty Global",
    period: "2015 — 2017",
    bullets: [
      "Designed end-to-end mobile and web experiences",
      "Introduced design system principles and reusable UI components",
      "Improved visual consistency and accelerated delivery speed",
    ],
  },
  {
    title: "Visual Design",
    company: "KPS Training & Consultancy",
    period: "2013 — 2015",
    bullets: [
      "Developed visual identity systems, training materials, and marketing collateral",
      "Delivered print and digital communication assets for corporate clients",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="max-w-[1170px] mx-auto px-6 py-16 border-t border-[#E3E3E3]"
    >
      {/* Section label: body-sm-strong, subtitle, sentence-case */}
      <p className="text-sm text-[#737373] mb-12">Experience</p>

      <div className="flex flex-col">
        {roles.map((role, i) => (
          <div
            key={i}
            className={`grid sm:grid-cols-[200px_1fr] gap-8 sm:gap-12 py-8 border-t border-[#E3E3E3] ${
              i === 0 ? "border-t-0 pt-0" : ""
            }`}
          >
            {/* Left: meta — body-sm-strong / subtitle */}
            <div className="flex flex-col gap-1 pt-0.5">
              <span className="text-sm text-[#737373]">{role.period}</span>
              <span className="text-base font-normal text-[#212121] mt-1">{role.title}</span>
              <span className="text-sm text-[#737373]">{role.company}</span>
            </div>

            {/* Right: bullets — body-md / subtitle */}
            <ul className="flex flex-col gap-2.5 list-none m-0 p-0">
              {role.bullets.map((b, j) => (
                <li
                  key={j}
                  className="flex items-start gap-2.5 text-base text-[#737373] leading-[1.5]"
                >
                  {/* Lime bullet — small accent, < 10% */}
                  <span className="mt-[7px] shrink-0 w-[5px] h-[5px] rounded-full bg-[#C8F542] block" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
