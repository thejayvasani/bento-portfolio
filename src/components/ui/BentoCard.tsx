"use client";

import { type ReactNode, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

// ============================================================
// Card position map for the bento grid
// ============================================================
export interface CardPosition {
  id: string;
  row: number;
  col: number;
}

export const CARD_POSITIONS: CardPosition[] = [
  // Column 0
  { id: "hero", row: 0, col: 0 },
  { id: "about", row: 1, col: 0 },
  { id: "flight", row: 1, col: 0.5 },
  { id: "coaching", row: 2, col: 0 },
  { id: "ebook", row: 3, col: 0 },

  // Column 1
  { id: "private-space", row: 0, col: 1 },
  { id: "onboarding", row: 1, col: 1 },

  // Column 2
  { id: "dark-mode", row: 0, col: 2 },
  { id: "pixel-sos", row: 0.5, col: 2 },
  { id: "exp", row: 1, col: 2 },
  { id: "google-ai", row: 2, col: 2 },

  // Column 3 (4th column - empty cards)
  { id: "empty-1", row: 0, col: 3 },
  { id: "empty-2", row: 1, col: 3 },
  { id: "empty-3", row: 2, col: 3 },
  { id: "empty-4", row: 3, col: 3 },
];

// ============================================================
// Physics constants
// ============================================================
const HOVER_SCALE = 1.04;
const MAX_PUSH = 14; // px — max displacement for closest neighbors

// Grid-distance thresholds for push tiers (using CARD_POSITIONS topology)
// These operate on Euclidean distance in abstract grid space, not pixels.
const GRID_DIST_CLOSE = 1.2;  // direct neighbor
const GRID_DIST_MED = 2.2;    // one card away
const GRID_DIST_FAR = 3.5;    // two cards away — still gets a tiny nudge

// ============================================================
// Shared registry: stores refs to all card DOM elements
// ============================================================
const cardRegistry = new Map<string, HTMLDivElement>();

// ============================================================
// Helper: get the center of a card relative to the [data-bento-grid]
// ============================================================
function getCardCenter(
  element: HTMLDivElement
): { x: number; y: number } | null {
  const grid = element.closest("[data-bento-grid]") as HTMLElement;
  if (!grid) return null;

  const rect = element.getBoundingClientRect();
  const gridRect = grid.getBoundingClientRect();

  return {
    x: rect.left - gridRect.left + rect.width * 0.5,
    y: rect.top - gridRect.top + rect.height * 0.5,
  };
}

// ============================================================
// Helper: compute grid-topology distance between two cards
// Uses CARD_POSITIONS (abstract row/col) so it works regardless
// of the physical pixel size of the grid.
// ============================================================
function getGridDistance(idA: string, idB: string): number | null {
  const a = CARD_POSITIONS.find((p) => p.id === idA);
  const b = CARD_POSITIONS.find((p) => p.id === idB);
  if (!a || !b) return null;

  return Math.sqrt(
    Math.pow(a.row - b.row, 2) + Math.pow(a.col - b.col, 2)
  );
}

// ============================================================
// Props
// ============================================================
interface BentoCardProps {
  cardId: string;
  children: ReactNode;
  isProject?: boolean;
  noScale?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

// ============================================================
// BentoCard Component
// ============================================================
export default function BentoCard({
  cardId,
  children,
  isProject = false,
  noScale = false,
  className = "",
  style,
}: BentoCardProps) {
  const { hoveredCardId, setHoveredCardId, setCursorVariant } = useCursor();
  const cardRef = useRef<HTMLDivElement>(null);

  // ---- Motion values (raw targets) ----
  const tgtScaleX = useMotionValue(1);
  const tgtScaleY = useMotionValue(1);
  const tgtTranslateX = useMotionValue(0);
  const tgtTranslateY = useMotionValue(0);

  // ---- Springs (smooth interpolated outputs) ----
  const springConfig = { stiffness: 200, damping: 25, mass: 0.8 };

  const springScaleX = useSpring(tgtScaleX, springConfig);
  const springScaleY = useSpring(tgtScaleY, springConfig);
  const springTranslateX = useSpring(tgtTranslateX, springConfig);
  const springTranslateY = useSpring(tgtTranslateY, springConfig);

  // ---- Register / unregister this card's DOM element ----
  useEffect(() => {
    if (cardRef.current) {
      cardRegistry.set(cardId, cardRef.current);
    }
    return () => {
      cardRegistry.delete(cardId);
    };
  }, [cardId]);

  // ---- Compute proximity push targets ----
  useEffect(() => {
    // Reset when nothing is hovered or this card opts out
    if (noScale || !hoveredCardId) {
      tgtScaleX.set(1);
      tgtScaleY.set(1);
      tgtTranslateX.set(0);
      tgtTranslateY.set(0);
      return;
    }

    // ---- Hovered card itself: just scale up, no translate ----
    if (cardId === hoveredCardId) {
      tgtScaleX.set(HOVER_SCALE);
      tgtScaleY.set(HOVER_SCALE);
      tgtTranslateX.set(0);
      tgtTranslateY.set(0);
      return;
    }

    // ---- Determine proximity via grid topology ----
    const gridDist = getGridDistance(cardId, hoveredCardId);
    if (gridDist === null || gridDist > GRID_DIST_FAR) {
      // Too far or unknown — no effect
      tgtScaleX.set(1);
      tgtScaleY.set(1);
      tgtTranslateX.set(0);
      tgtTranslateY.set(0);
      return;
    }

    // Intensity factor: 1.0 for closest, fading to 0.0 at GRID_DIST_FAR
    const t = 1 - gridDist / GRID_DIST_FAR;
    const ease = t * t; // quadratic ease for natural falloff

    // ---- Push direction from real DOM positions ----
    const ownEl = cardRef.current;
    const hoveredEl = cardRegistry.get(hoveredCardId);
    let nx = 0;
    let ny = 0;

    if (ownEl && hoveredEl) {
      const ownCenter = getCardCenter(ownEl);
      const hoveredCenter = getCardCenter(hoveredEl);

      if (ownCenter && hoveredCenter) {
        const dx = ownCenter.x - hoveredCenter.x;
        const dy = ownCenter.y - hoveredCenter.y;
        const pixelDist = Math.sqrt(dx * dx + dy * dy);

        if (pixelDist > 0) {
          nx = dx / pixelDist;
          ny = dy / pixelDist;
        }
      }
    }

    // Fall back to grid-position direction if DOM wasn't available
    if (nx === 0 && ny === 0) {
      const own = CARD_POSITIONS.find((p) => p.id === cardId);
      const hov = CARD_POSITIONS.find((p) => p.id === hoveredCardId);
      if (own && hov) {
        const dx = own.col - hov.col;
        const dy = own.row - hov.row;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > 0) {
          nx = dx / d;
          ny = dy / d;
        }
      }
    }

    // ---- Apply push translation ----
    const pushMag = MAX_PUSH * ease;
    tgtTranslateX.set(nx * pushMag);
    tgtTranslateY.set(ny * pushMag);

    // ---- Slight shrink on pushed cards (0.8% max) ----
    const shrinkAmt = 0.008 * ease;
    tgtScaleX.set(1 - shrinkAmt);
    tgtScaleY.set(1 - shrinkAmt);
  }, [hoveredCardId, cardId, noScale, tgtScaleX, tgtScaleY, tgtTranslateX, tgtTranslateY]);

  // ============================================================
  // Render
  // ============================================================
  return (
    <motion.div
      ref={cardRef}
      style={{
        x: springTranslateX,
        y: springTranslateY,
        scaleX: springScaleX,
        scaleY: springScaleY,
        zIndex: hoveredCardId === cardId ? 10 : 1,
        transformOrigin: "center center",
        position: "relative",
        willChange: "transform",
        ...style,
      }}
      onMouseEnter={() => {
        setHoveredCardId(cardId);
        if (isProject) setCursorVariant("project");
      }}
      onMouseLeave={() => {
        setHoveredCardId(null);
        setCursorVariant("default");
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}