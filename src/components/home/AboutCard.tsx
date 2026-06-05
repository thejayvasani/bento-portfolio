"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutCard() {
  return (
    <Link
      href="/about"
      className="block w-full overflow-hidden project-card"
      style={{
        height: "clamp(170px, 12vw, 212px)",
        backgroundColor: "var(--theme-bg-card)",
        borderRadius: 32,
        position: "relative",
        padding: 24,
      }}
    >
      <span
        className="font-semibold block"
        style={{
          fontSize: 16,
          letterSpacing: "-0.01em",
          color: "var(--theme-text)",
        }}
      >
        About me
      </span>
      <div className="flex items-center justify-center">
        <Image
          src="/images/profile.png"
          alt="Jay Vasani"
          width={120}
          height={120}
          quality={80}
          className="rounded-full object-cover card-image"
          style={{ width: 122, height: 122 }}
        />
      </div>
    </Link>
  );
}
