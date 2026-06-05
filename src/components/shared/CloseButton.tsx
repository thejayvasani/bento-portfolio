"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CloseButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/")}
      className="flex items-center justify-center w-[48px] h-[48px] rounded-full cursor-pointer transition-colors"
      style={{ backgroundColor: "var(--theme-close-bg)" }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--theme-close-hover-bg)")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--theme-close-bg)")}
      aria-label="Close"
    >
      <Image
        src="/images/icons/icon-close.svg"
        alt=""
        width={16}
        height={16}
        style={{ filter: "var(--theme-close-icon-filter)" }}
      />
    </button>
  );
}
