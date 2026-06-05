"use client";

import { motion } from "framer-motion";

interface ContentSectionProps {
  title?: string;
  body?: string[];
  children?: React.ReactNode;
}

export default function ContentSection({
  title,
  body,
  children,
}: ContentSectionProps) {
  return (
    <motion.div
      className="flex flex-col gap-[16px] w-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
    >
      {title && (
        <h2
          className="font-semibold"
          style={{
            fontSize: 24,
            lineHeight: "39px",
            color: "var(--theme-text)",
          }}
        >
          {title}
        </h2>
      )}

      {body &&
        body.map((paragraph, index) => (
          <p
            key={index}
            style={{
              fontSize: 16,
              lineHeight: "26px",
              color: "var(--theme-text)",
            }}
          >
            {paragraph}
          </p>
        ))}

      {children}
    </motion.div>
  );
}
