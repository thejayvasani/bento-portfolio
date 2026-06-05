"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface BulletGridProps {
  items: { icon: string; title: string }[];
}

export default function BulletGrid({ items }: BulletGridProps) {
  if (!items || items.length === 0) return null;

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 gap-[16px] w-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className="flex items-center gap-[12px]"
          style={{
            backgroundColor: "var(--theme-bullet-grid-bg)",
            borderRadius: 12,
            padding: 16,
          }}
        >
          <Image
            src={item.icon}
            alt=""
            width={24}
            height={24}
            className="shrink-0"
            style={{ filter: "var(--theme-icon-filter)" }}
          />
          <span
            className="font-semibold"
            style={{
              fontSize: 16,
              lineHeight: "26px",
              color: "var(--theme-bullet-grid-text)",
            }}
          >
            {item.title}
          </span>
        </div>
      ))}
    </motion.div>
  );
}
