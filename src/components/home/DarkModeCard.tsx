"use client";

import { useState } from "react";
import DarkModeToggle from "@/components/shared/ModeToggle";

export default function DarkModeCard() {
  const [isDark, setIsDark] = useState(true);

  const handleCardClick = () => {
    const isCurrentlyDark = document.documentElement.getAttribute("data-theme") !== "light";
    const nextMode = isCurrentlyDark ? "light" : "dark";
    localStorage.setItem("theme", nextMode);
    document.documentElement.setAttribute("data-theme", nextMode);
  };

  return (
    <div
      onClick={handleCardClick}
      className="w-full flex items-start justify-between cursor-pointer"
      style={{
        height: "clamp(110px, 8vw, 144px)",
        backgroundColor: "var(--theme-bg-card)",
        borderRadius: 32,
        padding: 24,
      }}
    >
      <span
        className="font-semibold"
        style={{
          fontSize: 24,
          letterSpacing: "-0.015em",
          color: "var(--theme-text)",
        }}
      >
        Dark Mode
      </span>

      <DarkModeToggle />
    </div>
  );
}