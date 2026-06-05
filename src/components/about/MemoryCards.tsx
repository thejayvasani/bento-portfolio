"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const cards = [
  {
    image: "/images/memory/sky.webp",
    color: "#FB2C36",
    rotate: -20.93,
    x: -220,
    y: 20,
  },
  {
    image: "/images/memory/poster.webp",
    color: "#00C950",
    rotate: 14.83,
    x: 220,
    y: 20,
  },
  {
    image: "/images/memory/dog.webp",
    color: "#F0B100",
    rotate: -5.52,
    x: 0,
    y: -30,
  },
];

// Stacked position offsets for each card
const stackOffsets = [
  { x: -8, y: -8, rotate: -3 }, // Bottom card - shifted left and up
  { x: 8, y: -4, rotate: 2 },    // Middle card - shifted right
  { x: 0, y: 8, rotate: -1 },    // Top card - shifted down
];

export default function MemoryCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center"
      style={{ height: 360 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {cards.map((card, index) => {
        return (
          <motion.div
            key={index}
            className="absolute rounded-[16px] overflow-hidden shadow-lg cursor-pointer"
            style={{
              width: 258,
              height: 258,
            }}
            initial={{
              opacity: 0,
              rotate: 0,
              x: 0,
              y: 0,
            }}
            animate={
              isInView
                ? {
                  opacity: 1,
                  // Spread position (when hovered)
                  x: isHovered ? card.x : stackOffsets[index].x,
                  y: isHovered ? card.y : stackOffsets[index].y,
                  rotate: isHovered ? card.rotate : stackOffsets[index].rotate,
                  zIndex: isHovered ? index + 10 : index,
                }
                : {
                  opacity: 0,
                  rotate: 0,
                  x: 0,
                  y: 0,
                }
            }
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
              mass: 0.8,
              delay: isInView ? index * 0.05 : 0,
            }}
          >
            <Image
              src={card.image}
              alt={`Memory card ${index + 1}`}
              fill
              quality={80}
              className="object-cover"
              sizes="258px"
            />
          </motion.div>
        );
      })}
    </div>
  );
}