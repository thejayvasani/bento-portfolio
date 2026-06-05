// src/components/shared/Logo.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface LogoProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

export default function Logo({ size = "medium", className = "" }: LogoProps) {
  const [isDark, setIsDark] = useState(true);

  const sizeMap = {
    small: { width: 50, height: 22 },
    medium: { width: 80, height: 40 },
    large: { width: 100, height: 50 },
  };

  const { width, height } = sizeMap[size];

  useEffect(() => {
    const theme = document.documentElement.getAttribute("data-theme");
    setIsDark(theme !== "light");

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "data-theme") {
          const newTheme = document.documentElement.getAttribute("data-theme");
          setIsDark(newTheme !== "light");
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className}>
      <Image
        src="/images/Logo/JV.svg"
        alt="Jay Vasani"
        width={width}
        height={height}
        priority
        style={{
          filter: isDark ? "brightness(0) invert(1)" : "brightness(0) invert(0)",
          transition: "filter 0.3s ease",
        }}
      />
    </div>
  );
}