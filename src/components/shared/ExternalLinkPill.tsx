import Image from "next/image";

interface ExternalLinkPillProps {
  text: string;
  href?: string;
}

export default function ExternalLinkPill({ text, href = "#" }: ExternalLinkPillProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-[8px] px-[20px] py-[13px] h-[38px] rounded-full hover:opacity-80 transition-opacity"
      style={{ backgroundColor: "var(--theme-pill-bg)" }}
    >
      <span
        className="text-[14px] font-medium leading-[23px] whitespace-nowrap"
        style={{ color: "#FFFFFF" }}
      >
        {text}
      </span>
      <Image
        src="/images/icons/icon-external-link.svg"
        alt=""
        width={12}
        height={12}
        style={{ filter: "brightness(0) invert(1)" }}
      />
    </a>
  );
}
