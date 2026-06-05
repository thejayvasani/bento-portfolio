"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export type CursorVariant = "default" | "project" | "hidden";

interface CustomCursorProps {
  variant: CursorVariant;
  onReset?: () => void; // callback to reset hoveredCardId in parent
}

export default function CustomCursor({ variant, onReset }: CustomCursorProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [isProjectVisible, setIsProjectVisible] = useState(false);
  // Internal override — forces cursor back to default on navigation
  const [forceDefault, setForceDefault] = useState(false);

  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  // When the route changes, reset cursor to default immediately
  useEffect(() => {
    if (pathname !== prevPathname.current) {
      prevPathname.current = pathname;
      setForceDefault(true);
      setIsProjectVisible(false);
      onReset?.();
      // Clear the force after a short delay so hover can work again on new page
      const t = setTimeout(() => setForceDefault(false), 500);
      return () => clearTimeout(t);
    }
  }, [pathname, onReset]);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 300, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  // Derive the active variant — forceDefault overrides whatever parent says
  const activeVariant = forceDefault ? "default" : variant;
  const isProject = activeVariant === "project";

  // Delay pill text visibility to avoid bg flash on enter
  // Immediately hide on exit or route change
  useEffect(() => {
    if (isProject) {
      const t = setTimeout(() => setIsProjectVisible(true), 80);
      return () => clearTimeout(t);
    } else {
      setIsProjectVisible(false);
    }
  }, [isProject]);

  const [isHoveredInteractive, setIsHoveredInteractive] = useState(false);

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const hasPointer =
        window.getComputedStyle(target).cursor === "pointer" ||
        target.closest(
          'a, button, input, textarea, select, [role="button"], [class*="cursor-pointer"]'
        );

      const isTextOrCardOrPill = target.closest(
        '[class*="card"], [class*="Card"], [class*="bento"], [class*="Bento"], [class*="pill"], [class*="Pill"], [class*="tag"], [class*="Tag"], [class*="badge"], [class*="Badge"], h1, h2, h3, h4, h5, h6, p, span, li, label'
      );

      setIsHoveredInteractive(!!(hasPointer || isTextOrCardOrPill));
    };

    const handleMouseOut = () => setIsHoveredInteractive(false);

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseleave", handleMouseOut);

    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseOut);
    };
  }, [isTouchDevice]);

  useEffect(() => {
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute("data-theme");
      setIsDark(theme !== "light");
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  if (isTouchDevice || !isVisible) return null;

  const cursorBg = isDark ? "#ffffff" : "#1A1A1A";
  const cursorText = isDark ? "#0D0E11" : "#FFFFFF";

  const xOffset = isProject ? "-50%" : "-6%";
  const yOffset = isProject ? "-50%" : "-10%";

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-9999 flex items-center justify-center overflow-visible"
      style={{ left: cursorX, top: cursorY }}
      animate={{
        x: xOffset,
        y: yOffset,
        width: isProject ? 130 : 28,
        height: isProject ? 42 : 28,
        borderRadius: isProject ? 9999 : 0,
        backgroundColor: isProject ? cursorBg : "rgba(255,255,255,0)",
        opacity: activeVariant === "hidden" ? 0 : 1,
        scale: isHoveredInteractive && !isProject ? 1.5 : 1,
        rotate: isHoveredInteractive && !isProject ? -15 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
        mass: 0.4,
      }}
    >
      <AnimatePresence mode="wait">
        {isProject && isProjectVisible ? (
          <motion.span
            key="pill-text"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.1 }}
            className="text-[14px] font-semibold tracking-wider whitespace-nowrap select-none"
            style={{ color: cursorText }}
          >
            View Project
          </motion.span>
        ) : !isProject ? (
          <motion.svg
            key="default-svg-cursor"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible"
          >
            <g id="Vector">
              <path
                d="M94.4524 37.4529L13.3173 0.864252C5.39728 -2.70736 -2.71964 5.44424 0.877647 13.357L37.7571 94.4791C41.0451 101.712 51.2525 101.875 54.7699 94.7513L66.5575 70.8789C67.46 69.0509 68.9307 67.5653 70.7488 66.6449L94.8343 54.4519C101.897 50.8768 101.668 40.7069 94.4524 37.4529Z"
                fill={isDark ? "#ffffff" : "#1A1A1A"}
                className="transition-colors duration-300"
              />
              <path
                d="M87.8267 45.5527L10.4043 10.4788L45.9767 87.9555L59.578 59.687L87.8267 45.5527Z"
                fill={isDark ? "#000000" : "#ffffff"}
                className="transition-colors duration-300"
              />
            </g>
          </motion.svg>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}