// components/ui/DarkModeToggle.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface DarkModeToggleProps {
  className?: string;
  onToggle?: (isDark: boolean) => void;
}

export default function DarkModeToggle({ className = "", onToggle }: DarkModeToggleProps) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored) {
      setIsDark(stored === "dark");
      document.documentElement.setAttribute("data-theme", stored);
    } else {
      // Default to dark if nothing stored
      const isCurrentlyDark = document.documentElement.getAttribute("data-theme") !== "light";
      setIsDark(isCurrentlyDark);
    }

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

  const toggle = (mode: "light" | "dark") => {
    setIsDark(mode === "dark");
    localStorage.setItem("theme", mode);
    document.documentElement.setAttribute("data-theme", mode);
    onToggle?.(mode === "dark");
  };

  const handleClick = () => {
    const next = isDark ? "light" : "dark";
    toggle(next);
  };

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        handleClick();
      }}
      className={`relative cursor-pointer flex items-center p-1 ${className || "w-[92px] h-[48px]"}`}
      style={{
        borderRadius: 999,
        backgroundColor: "var(--theme-bg-toggle)",
        transition: "background-color 0.3s ease",
      }}
      role="switch"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-checked={isDark}
      aria-label="Toggle dark mode"
    >
      {/* Sliding circle with spring animation */}
      <motion.div
        className="absolute bg-white rounded-full"
        style={{
          top: 4,
          bottom: 4,
          width: "calc(100% / 2 - 4px)",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
        }}
        animate={{
          left: isDark ? "calc(50% + 0px)" : "4px",
        }}
        transition={{
          type: "spring",
          stiffness: 800,
          damping: 20,
          mass: 0.8,
        }}
      />

      <div className="relative z-10 flex w-full h-full">
        {/* Sun icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggle("light");
          }}
          className="flex-1 flex items-center justify-center cursor-pointer border-none bg-transparent h-full"
          aria-label="Light mode"
        >
          <div className="relative w-[40%] h-[40%]">
            <Image
              src="/images/icons/icon-sun.svg"
              alt=""
              fill
              className="object-contain"
              style={{
                filter: isDark
                  ? "brightness(0) invert(0.50)"
                  : "brightness(0) invert(0.15)",
                transition: "filter 0.3s ease",
              }}
            />
          </div>
        </button>

        {/* Moon icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggle("dark");
          }}
          className="flex-1 flex items-center justify-center cursor-pointer border-none bg-transparent h-full"
          aria-label="Dark mode"
        >
          <div className="relative w-[35%] h-[35%]">
            <Image
              src="/images/icons/icon-moon.svg"
              alt=""
              fill
              className="object-contain"
              style={{
                filter: isDark
                  ? "brightness(0) invert(0.15)"
                  : "brightness(0) invert(0.40)",
                transition: "filter 0.3s ease",
              }}
            />
          </div>
        </button>
      </div>
    </div>
  );
}