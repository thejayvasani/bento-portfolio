import Image from "next/image";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center">
      <a
        href="https://www.linkedin.com/in/thejayvasani/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 mb-6! mx-auto rounded-full"
        style={{ backgroundColor: "var(--theme-bg-footer)" }}
      >
        <Image
          src="/images/icons/icon-linkedin.svg"
          alt="LinkedIn"
          width={24}
          height={24}
          style={{ filter: "var(--theme-icon-filter)" }}
        />
      </a>
      <p
        className="text-[14px] font-normal tracking-[0.14px] leading-[20px] pb-16! text-center"
        style={{ color: "var(--theme-text-muted)" }}
      >
        © 2026 Jay Vasani. Made with Google Antigravity.
      </p>
    </footer>
  );
}
