interface CareerTimelineProps {
  isMobile?: boolean;
}

export default function CareerTimeline({ isMobile = false }: CareerTimelineProps) {
  const jobs = [
    {
      company: "GBJ Buzz",
      role: "Product Designer",
      date: "Mar 2025 - Present",
      description: isMobile
        ? "Designing a SaaS product end-to-end, shipping a scalable design system that boosted engagement by 25% and cut dev time by 30%."
        : "Designing an innovative SaaS product end-to-end — from UX research and prototyping to usability testing — boosting user engagement by 25%. Built a scalable design system that cut development time by 30%, while collaborating closely with product and engineering in Agile sprints.",
    },
    {
      company: "ByteUprise",
      role: "Product Designer",
      date: "Sep 2024 - Mar 2025",
      description: isMobile
        ? "Shipped 15+ features driving $500K in revenue, redesigned onboarding to cut drop-offs by 35%, and built a modular design system."
        : "Launched 15+ features that drove $500K in revenue and sped up time-to-market by 20%. Redesigned the onboarding flow, cutting drop-offs by 35% in 3 months. Built a modular design system that reduced UI development time by 50%.",
    },
    {
      company: "FalconX",
      role: "Software Designer Intern",
      date: "Jan 2024 - Aug 2024",
      description: isMobile
        ? "Prototyped a stroke detection app achieving 92% task completion with 200+ clinicians, and unified 30+ brand assets in Figma."
        : "Prototyped a stroke detection app interface tested with 200+ clinicians, achieving 92% task completion vs. the industry average of 75%. Created a Figma-based design system unifying 30+ marketing assets, slashing rebranding costs by $20K.",
    },
    {
      company: "Design Pickle",
      role: "Graphic Designer",
      date: "Sep 2020 - Dec 2021",
      description: isMobile
        ? "Redesigned 12 product packages for e-commerce clients, driving $150K in incremental sales through stronger shelf appeal."
        : "Redesigned 12 product packages for e-commerce clients, driving $150K in incremental sales through improved shelf appeal and visual storytelling.",
    },
  ];

  return (
    <div className="flex flex-col">
      {jobs.map((job, index) => (
        <div key={index} className="flex flex-row gap-6">

          {/* Left: dot + line */}
          <div className="flex flex-col items-center">
            <div
              className="shrink-0 rounded-full mt-[7px]"
              style={{
                width: 12,
                height: 12,
                backgroundColor: "var(--theme-text-muted)",
              }}
            />
            {index < jobs.length - 1 && (
              <div
                className="w-[4px] flex-1 rounded-full mt-[4px]"
                style={{ backgroundColor: "var(--theme-connector)" }}
              />
            )}
          </div>

          {/* Right: job content */}
          <div
            className="flex flex-1 flex-col gap-[4px]"
            style={{ paddingBottom: index < jobs.length - 1 ? 32 : 0 }}
          >
            {/* Row 1: company + date side by side */}
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <span
                className="text-[18px] font-semibold leading-[27px]"
                style={{ color: "var(--theme-text)" }}
              >
                {job.company}
              </span>
              <span
                className="shrink-0 text-[14px] font-medium leading-[21px]"
                style={{ color: "var(--theme-text-muted)" }}
              >
                {job.date}
              </span>
            </div>

            {/* Row 2: role on its own line */}
            <span
              className="text-[16px] font-semibold leading-[22px]"
              style={{ color: "var(--theme-text)" }}
            >
              {job.role}
            </span>

            {/* Row 3: description */}
            <p
              className="text-[14px] leading-[21px] max-w-[90%] mt-[2px]"
              style={{ color: "var(--theme-text-muted)" }}
            >
              {job.description}
            </p>
          </div>

        </div>
      ))}
    </div>
  );
}