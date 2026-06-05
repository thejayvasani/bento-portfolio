"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease,
      delay: i * 0.12,
    },
  }),
};

interface HomeBannerProps {
  onGetInTouch: () => void;
}

export default function HomeBanner({ onGetInTouch }: HomeBannerProps) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check initial theme
    const theme = document.documentElement.getAttribute("data-theme");
    setIsDark(theme !== "light");

    // Listen for theme changes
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
    <div className="flex flex-col items-start gap-4 pb-25!">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <Image
          src={isDark ? "/images/Logo/JV.svg" : "/images/Logo/JV-dark.svg"}
          alt="Jay Vasani"
          width={80}
          height={40}
          priority
          style={{
            transition: "filter 0.3s ease",
          }}
        />
      </motion.div>

      {/* Headline */}
      <div className="mt-[20px]">
        {["Hi, I'm Jay", "I design impactful", "products that scale."].map(
          (line, i) => (
            <motion.h1
              key={i}
              custom={i}
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              className="font-semibold"
              style={{
                fontSize: "clamp(36px, 4.5vw, 60px)",
                lineHeight: "clamp(44px, 5.5vw, 70px)",
                letterSpacing: "-0.02em",
                color: "var(--theme-text)",
              }}
            >
              {line}
            </motion.h1>
          )
        )}
      </div>

      {/* Subtext row */}
      <motion.div
        className="flex items-center gap-[12px] mt-2! flex-wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease, delay: 0.5 }}
      >
        <span
          className="font-medium"
          style={{
            fontSize: 16,
            letterSpacing: "-0.01em",
            color: "var(--theme-text)",
          }}
        >
          Currently at
        </span>

        {/* GBJ Buzz Badge */}
        <motion.div
          className="flex items-center justify-center gap-2 px-3! py-2! company-badge cursor-pointer"
          style={{
            backgroundColor: "var(--theme-badge-bg)",
            borderRadius: 78,
          }}
          animate={{ rotate: 1.48, scale: 1 }}
          whileHover={{ rotate: 0, scale: 1.08 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            mass: 0.8,
          }}
          onClick={() => window.open("https://gbjbuzz.com", "_blank")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              window.open("https://gbjbuzz.com", "_blank");
            }
          }}
        >
          <Image
            src="/images/gbj-logo.png"
            alt="GBJ Buzz"
            width={20}
            height={20}
            quality={80}
            className="rounded-full"
          />
          <span
            className="font-medium"
            style={{ fontSize: 14, letterSpacing: "-0.01em", color: "var(--theme-text)" }}
          >
            GBJ Buzz
          </span>
        </motion.div>

        {/* Ex-ByteUprise Badge */}
        <motion.div
          className="flex items-center px-3! py-2! company-badge cursor-pointer"
          style={{
            backgroundColor: "#AEC2FE",
            borderRadius: 78,
            color: "#162456",
          }}
          animate={{ rotate: -2.21, scale: 1 }}
          whileHover={{ rotate: 0, scale: 1.08 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            mass: 0.8,
          }}
          onClick={() => window.open("https://byteuprise.com", "_blank")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              window.open("https://byteuprise.com", "_blank");
            }
          }}
        >
          <span
            className="font-medium"
            style={{ fontSize: 14, letterSpacing: "-0.01em" }}
          >
            Ex-ByteUprise
          </span>
        </motion.div>
      </motion.div>

      {/* Get in touch button */}
      <motion.button
        onClick={onGetInTouch}
        className="flex items-center gap-2 rounded-full cursor-pointer mt-6! border-0 whitespace-nowrap"
        style={{
          height: 50,
          padding: "0 24px",
          backgroundColor: "var(--theme-cta-bg)",
        }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.97 }}
      >
        <Image
          src="/images/icons/icon-mail.svg"
          alt=""
          width={20}
          height={20}
          className="shrink-0"
          style={{ filter: "var(--theme-icon-filter-white)" }}
        />
        <span
          className="font-semibold whitespace-nowrap"
          style={{ fontSize: 15, letterSpacing: "-0.01em", color: "var(--theme-cta-text)" }}
        >
          Get in touch
        </span>
      </motion.button>
    </div>
  );
}