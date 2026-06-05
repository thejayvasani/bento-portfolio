"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";

const experienceData = [
  { company: "Design Pickle", role: "Graphic Designer", duration: "1 yr 3m", yearRange: "2020-21", color: "#8EC5FF" },
  { company: "FalconX", role: "Software Designer", duration: "6m", yearRange: "2024", color: "#2B7FFF" },
  { company: "ByteUprise", role: "Product Designer", duration: "7m", yearRange: "2024", color: "#1447E6" },
  { company: "GBJ Buzz", role: "Product Designer", duration: "1 yr 4m", yearRange: "2026", color: "#1C398E" },
];

const getExperienceByIndex = (index: number) => {
  if (index >= 0 && index <= 8) return experienceData[0];
  if (index >= 9 && index <= 17) return experienceData[1];
  if (index >= 18 && index <= 23) return experienceData[2];
  return experienceData[3];
};

export default function ExpCard() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isTimelineHovered, setIsTimelineHovered] = useState(false);
  const [activeData, setActiveData] = useState<typeof experienceData[0] | null>(null);

  const timelineRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  // GSAP tweens refs for cleanup
  const cardTweenRef = useRef<gsap.core.Tween | null>(null);
  const pointerTweenRef = useRef<gsap.core.Tween | null>(null);
  const barsTweensRef = useRef<gsap.core.Tween[]>([]);

  const totalBars = 31;
  const barWidth = 10;
  const barGap = 6;
  const totalWidth = totalBars * barWidth + (totalBars - 1) * barGap;

  // Update active data when hoveredIndex changes
  useEffect(() => {
    if (hoveredIndex !== null) {
      setActiveData(getExperienceByIndex(hoveredIndex));
    }
  }, [hoveredIndex]);

  // Initialize bars with GSAP set
  useEffect(() => {
    barsRef.current.forEach((bar) => {
      if (bar) {
        gsap.set(bar, { scaleY: 1 });
      }
    });
  }, []);

  // Animate overlay card position with GSAP
  useEffect(() => {
    if (hoveredIndex !== null && cardRef.current && pointerRef.current) {
      const barCenter = hoveredIndex * (barWidth + barGap) + barWidth / 2;
      const cardWidth = cardRef.current.offsetWidth;

      let cardLeft = barCenter - cardWidth / 2;
      const minLeft = -cardWidth + 20;
      const maxLeft = totalWidth - 20;
      cardLeft = Math.max(minLeft, Math.min(maxLeft, cardLeft));

      const pointerLeft = barCenter - cardLeft;

      // Kill previous tweens
      if (cardTweenRef.current) cardTweenRef.current.kill();
      if (pointerTweenRef.current) pointerTweenRef.current.kill();

      // Animate card position
      cardTweenRef.current = gsap.to(cardRef.current, {
        left: cardLeft,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });

      // Animate pointer position
      pointerTweenRef.current = gsap.to(pointerRef.current, {
        left: pointerLeft,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  }, [hoveredIndex, barWidth, barGap, totalWidth]);

  // Animate card visibility - only show when timeline is hovered
  useEffect(() => {
    if (cardRef.current) {
      if (isTimelineHovered && activeData) {
        gsap.to(cardRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(cardRef.current, {
          opacity: 0,
          y: 10,
          duration: 0.2,
          ease: "power2.in",
          overwrite: "auto",
        });
      }
    }
  }, [isTimelineHovered, activeData]);

  // Animate bars scale - only animate when timeline is hovered
  useEffect(() => {
    // Kill all previous bar tweens
    barsTweensRef.current.forEach(tween => tween.kill());
    barsTweensRef.current = [];

    barsRef.current.forEach((bar, i) => {
      if (!bar) return;

      let targetScale = 1;
      if (isTimelineHovered && hoveredIndex !== null) {
        const dist = Math.abs(i - hoveredIndex);
        if (dist === 0) targetScale = 1.3;
        else if (dist === 1) targetScale = 1.2;
        else if (dist === 2) targetScale = 1.1;
      }

      const tween = gsap.to(bar, {
        scaleY: targetScale,
        duration: 0.4,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
      });

      barsTweensRef.current.push(tween);
    });
  }, [hoveredIndex, isTimelineHovered]);

  // Handle mouse move only on timeline bars
  const handleTimelineMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;

    const timelineRect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - timelineRect.left;
    const index = Math.floor(x / (barWidth + barGap));

    if (index >= 0 && index < totalBars) {
      setHoveredIndex(index);
    }
  }, [barWidth, barGap, totalBars]);

  // Handle timeline hover enter/leave
  const handleTimelineMouseEnter = () => {
    setIsTimelineHovered(true);
  };

  const handleTimelineMouseLeave = () => {
    setIsTimelineHovered(false);
    // Don't clear hoveredIndex immediately to allow smooth exit
    setTimeout(() => {
      setHoveredIndex(null);
    }, 200);
  };

  const getBarColor = (index: number) => {
    const expData = getExperienceByIndex(index);
    return expData.color;
  };

  // Cleanup tweens on unmount
  useEffect(() => {
    return () => {
      if (cardTweenRef.current) cardTweenRef.current.kill();
      if (pointerTweenRef.current) pointerTweenRef.current.kill();
      barsTweensRef.current.forEach(tween => tween.kill());
    };
  }, []);

  return (
    <div
      className="w-full relative"
      style={{
        backgroundColor: "var(--theme-bg-card-alt)",
        borderRadius: 32,
        padding: 24,
      }}
    >
      {/* ── DESKTOP LAYOUT ── */}
      <div className="hidden lg:flex flex-col justify-between w-full h-full" style={{ overflow: "visible" }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6!">
          <span
            className="font-semibold"
            style={{ fontSize: 26, letterSpacing: "-0.015em", color: "var(--theme-text)" }}
          >
            EXP
          </span>
          <div className="flex items-center gap-1">
            <Image
              src="/images/icons/icon-exp-arrow.svg"
              alt=""
              width={10}
              height={10}
              style={{ filter: "var(--theme-icon-filter)" }}
            />
            <span style={{ fontSize: 13, letterSpacing: "0.05em", color: "var(--theme-text)" }}>
              HOVER TO EXPLORE
            </span>
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex items-end gap-4!">
          <div className="flex flex-col flex-1 relative" style={{ overflow: "visible" }}>
            {/* Year labels */}
            <div
              className="flex justify-between text-[11px] mb-3!"
              style={{
                maxWidth: totalWidth,
                color: "var(--theme-text-dim)",
              }}
            >
              <span>2020-21</span>
              <span>2024</span>
              <span>2024</span>
              <span>2026</span>
              <span></span>
            </div>

            {/* Timeline bars container - hover events only on this area */}
            <div
              ref={timelineRef}
              className="relative"
              style={{ maxWidth: totalWidth, height: 57, overflow: "visible" }}
              onMouseMove={handleTimelineMouseMove}
              onMouseEnter={handleTimelineMouseEnter}
              onMouseLeave={handleTimelineMouseLeave}
            >
              {/* Bars */}
              <div className="flex items-center gap-[6px] h-full relative z-0">
                {Array.from({ length: totalBars }).map((_, i) => {
                  const barColor = getBarColor(i);
                  return (
                    <div
                      key={i}
                      ref={el => { barsRef.current[i] = el; }}
                      style={{
                        width: barWidth,
                        height: 57,
                        backgroundColor: barColor,
                        borderRadius: 999,
                        transformOrigin: "center",
                      }}
                    />
                  );
                })}
              </div>

              {/* Overlay Card */}
              <div
                ref={cardRef}
                style={{
                  position: "absolute",
                  top: 80,
                  left: 0,
                  width: 164,
                  zIndex: 25,
                  opacity: 0,
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#2B7FFF",
                    borderRadius: 16,
                    padding: "12px 16px",
                    boxShadow: "0 8px 30px rgba(43, 127, 255, 0.3)",
                  }}
                  className="flex flex-col items-start gap-1 relative"
                >
                  {/* Pointer Triangle */}
                  <div
                    ref={pointerRef}
                    style={{
                      position: "absolute",
                      top: -8,
                      left: 0,
                      width: 16,
                      height: 16,
                      backgroundColor: "#2B7FFF",
                      transform: "translateX(-50%) rotate(45deg)",
                      borderRadius: 3.75,
                      zIndex: -1,
                    }}
                  />

                  {activeData && (
                    <>
                      <span className="font-bold text-white text-left text-[14px] leading-tight">
                        {activeData.company}
                      </span>
                      <span className="text-[14px] text-white/80 text-left leading-tight">
                        {activeData.role}
                      </span>
                      <div className="px-2! py-0.5 rounded-full border border-white/30 bg-white/15 mt-1">
                        <span className="text-white text-[13px] font-medium whitespace-nowrap">
                          {activeData.duration}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Total years */}
          <span className="font-semibold text-[25px] leading-[57px] shrink-0" style={{ color: "var(--theme-text)" }}>
            2 yrs
          </span>
        </div>
      </div>

      {/* ── MOBILE LAYOUT ── */}
      <div className="flex lg:hidden flex-col w-full gap-2">
        {/* Top: EXP Label */}
        <span
          className="font-semibold"
          style={{ fontSize: 26, letterSpacing: "-0.015em", color: "var(--theme-text)" }}
        >
          EXP
        </span>

        {/* Middle: Active Experiences */}
        <div className="flex gap-[11px] items-center w-full">
          {/* ByteUprise */}
          <div className="flex flex-col gap-[2px] flex-1 w-[138px]">
            <div className="flex items-center gap-[8px]">
              <span className="text-[12px] tracking-[0.12px]" style={{ color: "var(--theme-text-muted)" }}>
                Product
              </span>
              <div className="px-[8px] rounded-full" style={{ backgroundColor: "var(--theme-exp-tag-bg)" }}>
                <span style={{ color: "var(--theme-exp-tag-text)", fontSize: 10, fontWeight: 600 }}>
                  07 m
                </span>
              </div>
            </div>
            <span className="text-[12px] font-medium tracking-[0.12px]" style={{ color: "var(--theme-text)" }}>
              ByteUprise
            </span>
          </div>

          {/* GBJ Buzz */}
          <div className="flex flex-col gap-[2px] w-[138px]">
            <div className="flex items-center gap-[8px]">
              <span className="text-[12px] tracking-[0.12px]" style={{ color: "var(--theme-text-muted)" }}>
                Product
              </span>
              <div className="px-[8px] rounded-full" style={{ backgroundColor: "var(--theme-exp-tag-bg)" }}>
                <span style={{ color: "var(--theme-exp-tag-text)", fontSize: 10, fontWeight: 600 }}>
                  1y 4m
                </span>
              </div>
            </div>
            <span className="text-[12px] font-medium tracking-[0.12px]" style={{ color: "var(--theme-text)" }}>
              GBJ Buzz
            </span>
          </div>
        </div>

        {/* Bottom: Progress Bars & Years */}
        <div className="flex items-end gap-[17px] w-full">
          <div className="flex flex-col flex-1 gap-[8px]">
            {/* Shortened mobile progress bars (20 bars) */}
            <div className="flex items-center gap-[4px] h-[40px] w-[267px]">
              {Array.from({ length: 20 }).map((_, i) => {
                const isRecent = i >= 10;
                return (
                  <div
                    key={`mobile-bar-${i}`}
                    className="flex-1 rounded-full h-full"
                    style={{ backgroundColor: isRecent ? "var(--theme-exp-bar-active, #193CB8)" : "var(--theme-exp-bar-inactive, #2B7FFF)" }}
                  />
                );
              })}
            </div>

            <div
              className="flex justify-between w-full"
            >
              <div className="flex-1">
                <span className="text-[11px] tracking-[-0.22px]" style={{ color: "var(--theme-text-dim)" }}>2024</span>
              </div>
              <div className="w-[138px]">
                <span className="text-[11px] tracking-[-0.22px]" style={{ color: "var(--theme-text-dim)" }}>2025</span>
              </div>
            </div>
          </div>

          <span className="font-bold text-[20px] shrink-0 pb-9" style={{ color: "var(--theme-text)" }}>
            2 yrs
          </span>
        </div>
      </div>
    </div>
  );
}