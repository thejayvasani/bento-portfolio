"use client";

import { useState, useEffect, useRef } from "react";
import { useCursor } from "@/context/CursorContext";
import { animate } from "framer-motion";

export default function FlightCard() {
  const { hoveredCardId } = useCursor();
  const isHovered = hoveredCardId === "flight";
  const [hasHovered, setHasHovered] = useState(false);
  const [planeProgress, setPlaneProgress] = useState(0);
  const animationRef = useRef<any>(null);

  useEffect(() => {
    if (isHovered) {
      setHasHovered(true);
      if (animationRef.current) animationRef.current.stop();

      // Get current progress value to animate FROM (not always 0)
      animationRef.current = animate(planeProgress, 100, {
        duration: 2.2,
        ease: [0.25, 0.1, 0.25, 1],
        onUpdate: (value) => setPlaneProgress(value),
      });
    } else if (hasHovered) {
      if (animationRef.current) animationRef.current.stop();

      // Return to start from wherever the plane currently is
      animationRef.current = animate(planeProgress, 0, {
        duration: 1.6,
        ease: [0.25, 0.1, 0.25, 1],
        onUpdate: (value) => setPlaneProgress(value),
      });
    }
  }, [isHovered]);

  // Curve control points in SVG viewBox space (viewBox="0 0 200 60")
  const P0 = { x: 0, y: 52 };
  const P1 = { x: 100, y: 8 };
  const P2 = { x: 200, y: 52 };

  const getBezierPoint = (t: number) => ({
    x: Math.pow(1 - t, 2) * P0.x + 2 * (1 - t) * t * P1.x + Math.pow(t, 2) * P2.x,
    y: Math.pow(1 - t, 2) * P0.y + 2 * (1 - t) * t * P1.y + Math.pow(t, 2) * P2.y,
  });

  const getRotation = (t: number) => {
    const tc = Math.min(Math.max(t, 0.001), 0.999);
    const dx = 2 * (1 - tc) * (P1.x - P0.x) + 2 * tc * (P2.x - P1.x);
    const dy = 2 * (1 - tc) * (P1.y - P0.y) + 2 * tc * (P2.y - P1.y);
    return (Math.atan2(dy, dx) * 180) / Math.PI - 320;
  };

  const t = planeProgress / 100;
  const pos = getBezierPoint(t);
  const rotation = getRotation(t);

  // Plane circle radius in SVG units
  const R = 24;
  // Icon size in SVG units
  const iconSize = 32;

  return (
    <div
      className="w-full flex flex-col justify-center cursor-pointer overflow-visible "
      style={{
        backgroundColor: "var(--theme-bg-card)",
        borderRadius: 32,
        padding: 24,
        height: "clamp(170px, 12vw, 208px)",
      }}
    >
      <div className="flex items-center justify-between relative">
        {/* SRT - Left side */}
        <div className="flex flex-col items-start z-10">
          <span
            className="font-bold"
            style={{ fontSize: 40, letterSpacing: "-0.02em", color: "var(--theme-text)" }}
          >
            SRT
          </span>
          <span style={{ fontSize: 12, color: "var(--theme-text-muted)" }}>Surat</span>
        </div>

        {/* Flight path SVG — single coordinate system */}
        <div className="flex-1 mx-2" style={{ height: 72 }}>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 200 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            overflow="visible"
          >
            {/* Dashed bezier curve */}
            <path
              d={`M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`}
              stroke="var(--theme-text-muted)"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />

            {/* Start dot */}
            <circle cx={P0.x} cy={P0.y} r="8" fill="var(--theme-text-muted)" />

            {/* End dot */}
            <circle cx={P2.x} cy={P2.y} r="8" fill="var(--theme-text-muted)" />

            {/* Plane group — translated to curve position */}
            <g transform={`translate(${pos.x}, ${pos.y})`} className="hidden lg:block">
              {/* Circle background */}
              <circle
                cx={0}
                cy={0}
                r={R}
                fill="var(--theme-bg-card)"
                stroke="var(--theme-flight-border, rgba(255,255,255,0.2))"
                strokeWidth="1.5"
              />
              {/* Icon rotated to follow curve tangent */}
              <g transform={`rotate(${rotation})`}>
                <image
                  href="/images/icons/icon-flight.svg"
                  x={-iconSize / 2}
                  y={-iconSize / 2}
                  width={iconSize}
                  height={iconSize}
                  style={{ filter: "var(--theme-icon-filter)" }}
                />
              </g>
            </g>
          </svg>
        </div>

        {/* LHR - Right side */}
        <div className="flex flex-col items-end z-10">
          <span
            className="font-bold"
            style={{ fontSize: 40, letterSpacing: "-0.02em", color: "var(--theme-text)" }}
          >
            NGP
          </span>
          <span style={{ fontSize: 12, color: "var(--theme-text-muted)" }}>Nagpur</span>
        </div>
      </div>
    </div>
  );
}