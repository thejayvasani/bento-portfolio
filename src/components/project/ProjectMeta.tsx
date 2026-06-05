"use client";

interface ProjectMetaProps {
  meta: {
    product: string;
    role: string;
    timeline: string;
    skills: string;
    team: string;
  };
}

function MetaColumn({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-[4px] flex-1 min-w-0">
      <span
        className="font-normal"
        style={{
          fontSize: 14,
          lineHeight: "23px",
          color: "var(--theme-text-muted)",
        }}
      >
        {label}
      </span>
      <span
        className="font-medium"
        style={{
          fontSize: 16,
          lineHeight: "26px",
          color: "var(--theme-text)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

export default function ProjectMeta({ meta }: ProjectMetaProps) {
  return (
    <div
      className="w-full flex flex-col gap-[24px]"
      style={{
        borderTop: "1px solid var(--theme-border)",
        borderBottom: "1px solid var(--theme-border)",
        paddingTop: 24,
        paddingBottom: 24,
      }}
    >
      {/* Top row: 4 columns on desktop, 2 on mobile */}
      <div className="grid grid-cols-2 md:flex gap-[24px]">
        <MetaColumn label="Product" value={meta.product} />
        <MetaColumn label="My role" value={meta.role} />
        <MetaColumn label="Timeline" value={meta.timeline} />
        <MetaColumn label="Skills" value={meta.skills} />
      </div>

      {/* Bottom row: Team */}
      <div className="flex flex-col gap-[4px]">
        <span
          className="font-normal"
          style={{
            fontSize: 14,
            lineHeight: "23px",
            color: "var(--theme-text-muted)",
          }}
        >
          Team
        </span>
        <span
          className="font-medium"
          style={{
            fontSize: 16,
            lineHeight: "26px",
            color: "var(--theme-text)",
          }}
        >
          {meta.team}
        </span>
      </div>
    </div>
  );
}
