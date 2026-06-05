// src/components/shared/ProgressTag.tsx

interface ProgressTagProps {
  tag?: "Shipped" | "in Progress" | "Locked" | "Beta" | "Current Project" | "Personal";
  className?: string;
}

export default function ProgressTag({ tag = "Shipped", className = "" }: ProgressTagProps) {
  const tagConfig: Record<string, { label: string; color: string }> = {
    Shipped: {
      label: "SHIPPED",
      color: "#00C950",
    },
    "in Progress": {
      label: "IN PROGRESS",
      color: "#2B7FFF",
    },
    Locked: {
      label: "LOCKED",
      color: "#EF4444",
    },
    Beta: {
      label: "BETA PHASE",
      color: "#F59E0B",
    },
    "Current Project": {
      label: "CURRENT PROJECT",
      color: "#8B5CF6", // Purple for current project
    },
    "Personal": {
      label: "PERSONAL",
      color: "#A855F7", // Different purple for personal project
    },
  };

  const config = tagConfig[tag];

  if (!config) {
    console.warn(`ProgressTag: Unknown tag "${tag}"`);
    return null;
  }

  const { label, color } = config;

  return (
    <div
      className={`flex justify-center items-center gap-[6px] rounded-btn px-3! py-1! ${className}`}
      style={{
        backgroundColor: "var(--theme-tag-bg)",
        transition: "background-color 0.3s ease"
      }}
    >
      <div
        className="w-[9px] h-[9px] rounded-full"
        style={{
          backgroundColor: color,
          transition: "background-color 0.3s ease"
        }}
      />
      <span
        className="text-[13px] font-medium tracking-[0.26px] leading-[21px] whitespace-nowrap"
        style={{
          color: "var(--theme-text)",
          transition: "color 0.3s ease"
        }}
      >
        {label}
      </span>
    </div>
  );
}