"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ModeToggle from "@/components/shared/ModeToggle";
import CloseButton from "@/components/shared/CloseButton";
import Logo from "@/components/shared/Logo";
import SkillTags from "@/components/about/SkillTags";
import CareerTimeline from "@/components/about/CareerTimeline";
import MemoryCards from "@/components/about/MemoryCards";

const ease = [0.16, 1, 0.3, 1] as const;

const scrollReveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease },
  viewport: { once: true, margin: "-80px" },
};

// Wrapper component for Logo with tooltip and link
function LogoWithTooltip() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        href="https://drive.google.com/file/d/1soGWrNKg-5CkGL-Y1shxUM1t3blSXnF6/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        className="block cursor-pointer"
      >
        <Logo />
      </Link>

      {/* Animated Tooltip with theme support */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 px-3 py-2 text-sm font-medium rounded-full whitespace-nowrap pointer-events-none shadow-lg"
            style={{
              backgroundColor: "var(--theme-text)",
              color: "var(--theme-bg)",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          >
            <span>View My Resume</span>
            {/* Tooltip arrow with theme colors */}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-transparent"
              style={{
                borderTopColor: "var(--theme-text)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AboutPage() {
  return (
    <motion.div
      className="relative min-h-screen"
      style={{ backgroundColor: "var(--theme-bg)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
    >
      {/* Top-right controls */}
      <div className="fixed right-4 md:right-[32px]! top-4 md:top-[32px]! z-50 flex gap-3 md:gap-[16px]">
        <ModeToggle />
        <CloseButton />
      </div>

      {/* Content column */}
      <div
        className="max-w-[860px] px-4 md:px-[24px] pb-[80px] pt-20! md:pt-[120px]!"
        style={{ marginLeft: "auto", marginRight: "auto" }}
      >
        {/* Profile image */}
        <motion.div
          className="mb-[48px] flex justify-start"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.1 }}
        >
          <Image
            src="/images/profile.png"
            alt="Jay Vasani"
            width={160}
            height={160}
            className="rounded-full object-cover"
            style={{ width: "clamp(120px, 20vw, 160px)", height: "clamp(120px, 20vw, 160px)" }}
            priority
          />
        </motion.div>

        {/* Hero bio */}
        <motion.h1
          className="mb-10! mt-10! text-[28px] md:text-[48px] font-semibold leading-tight"
          style={{ color: "var(--theme-text)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.2 }}
        >
          Hi there, I&apos;m Jay, a Product Designer at GBJ Buzz with 2+ years
          of experience in Surat.
        </motion.h1>

        {/* Detailed bio paragraphs */}
        <div className="mb-[64px] flex flex-col gap-7!">
          <motion.p
            className="text-[20px] md:text-[28px] font-semibold leading-[36px] md:leading-[46px]"
            style={{ color: "var(--theme-text)" }}
            {...scrollReveal}
          >
            Currently, I'm designing a SaaS product at GBJ Buzz — building scalable design systems and end-to-end UX that's already pushed user engagement up by 25%. Before this, at ByteUprise, I shipped 15+ features that drove $500K in revenue and cut onboarding drop-offs by 35%.
          </motion.p>

          <motion.p
            className="text-[20px] md:text-[28px] font-semibold leading-[36px] md:leading-[46px]"
            style={{ color: "var(--theme-text)" }}
            {...scrollReveal}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
          >
            I care about design that actually moves numbers — less pixel-pushing, more solving real problems. I'm particularly interested in how good systems thinking can scale UX for tens of thousands of users without breaking under pressure. Certified in NN/g UX methodologies, and always nerding out over interaction patterns and accessibility.
          </motion.p>

          <motion.p
            className="text-[20px] md:text-[28px] font-semibold leading-[36px] md:leading-[46px]"
            style={{ color: "var(--theme-text)" }}
            {...scrollReveal}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
          >
            When I'm not in Figma, I'm out cycling, painting, or hunting down interesting local food somewhere new.
          </motion.p>
        </div>

        {/* Skill tags */}
        <motion.div className="mt-12! mb-12!" {...scrollReveal}>
          <SkillTags />
        </motion.div>

        {/* Career section */}
        <motion.div className="mb-12! mt-18!" {...scrollReveal}>
          <h2
            className="text-[24px] font-semibold leading-[36px]"
            style={{ color: "var(--theme-text)" }}
          >
            My career
          </h2>
        </motion.div>

        <motion.div className="mb-12" {...scrollReveal}>
          <CareerTimeline />
        </motion.div>

        {/* Memory cards */}
        <motion.div className="mb-12" {...scrollReveal}>
          <MemoryCards />
        </motion.div>

        {/* ── Footer with JV Logo ──────────────────────────────── */}
        <motion.div
          className="flex justify-center pt-[40px] pb-[20px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <LogoWithTooltip />
        </motion.div>
      </div>
    </motion.div>
  );
}