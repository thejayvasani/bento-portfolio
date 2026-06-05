"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface NestedFeatureProps {
  icon: string;
  title: string;
  body: string;
}

export default function NestedFeature({
  icon,
  title,
  body,
}: NestedFeatureProps) {
  const bodyParagraphs = body.split("\n").filter((p) => p.trim().length > 0);

  return (
    <motion.div
      className="flex gap-[16px] w-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
    >
      <Image
        src={icon}
        alt=""
        width={30}
        height={30}
        className="shrink-0"
        style={{ width: 30, height: 30, filter: "var(--theme-icon-filter)" }}
      />
      <div className="flex flex-col gap-[8px]">
        <h3
          className="font-semibold"
          style={{
            fontSize: 20,
            lineHeight: "33px",
            color: "var(--theme-text)",
          }}
        >
          {title}
        </h3>
        {bodyParagraphs.map((paragraph, index) => (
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
      </div>
    </motion.div>
  );
}
