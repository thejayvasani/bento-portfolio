"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import ProgressTag from "@/components/shared/ProgressTag";

interface ProjectCardProps {
    slug: string;
    title: string;
    subtitle?: string;
    image: string;
    tag?: "Shipped" | "in Progress" | "Locked" | "Beta" | "Current Project" | "Personal";
    variant?: "large" | "medium" | "wide" | "wide-short";
    imageStyle?: React.CSSProperties;
    customImage?: React.ReactNode | ((isHovered: boolean) => React.ReactNode);
    // New prop to force text color (useful for cards that should always have white text)
    forceLightText?: boolean;
}

export default function ProjectCard({
    slug,
    title,
    subtitle,
    image,
    tag,
    variant = "medium",
    customImage,
    forceLightText = false,
}: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    const heightMap: Record<string, string> = {
        large: "clamp(550px, 42vw, 765px)",
        medium: "clamp(320px, 24vw, 438px)",
        wide: "clamp(340px, 25vw, 458px)",
        "wide-short": "clamp(230px, 17vw, 306px)",
    };

    const isLarge = variant === "large";

    // Determine text colors based on forceLightText prop
    const titleColor = forceLightText ? "#ffffff" : "var(--theme-text)";
    const subtitleColor = forceLightText ? "rgba(255, 255, 255, 0.8)" : "var(--theme-text-dim)";

    return (
        <Link
            id={`project-card-${slug}`}
            href={`/work/${slug}`}
            className="block project-card relative overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const computedStyle = window.getComputedStyle(e.currentTarget);
                const bg = computedStyle.backgroundColor;
                (window as any).__lastClickedCardRect = {
                    left: rect.left,
                    top: rect.top,
                    width: rect.width,
                    height: rect.height,
                    bg: bg && bg !== "rgba(0, 0, 0, 0)" ? bg : "var(--theme-bg-card)",
                };
            }}
            style={{
                width: "100%",
                height: heightMap[variant],
                borderRadius: 32,
                backgroundColor: isLarge ? "var(--theme-bg-card)" : "transparent",
                padding: 24,
            }}
        >
            {/* Progress tag */}
            <div
                className="absolute z-10"
                style={{
                    top: 24,
                    right: 24,
                }}
            >
                <ProgressTag tag={tag} />
            </div>

            {isLarge ? (
                <>
                    {/* Large card: centered image */}
                    <div
                        className="absolute overflow-hidden"
                        style={{
                            left: "50%",
                            transform: "translateX(-50%)",
                            top: 125,
                            width: 247,
                            height: 499,
                        }}
                    >
                        {customImage ? (
                            typeof customImage === 'function' ? customImage(isHovered) : customImage
                        ) : (
                            <Image
                                src={image}
                                alt={title}
                                width={540}
                                height={787}
                                quality={80}
                                className="card-image object-cover"
                                style={{
                                    width: "218%",
                                    height: "157%",
                                    position: "absolute",
                                    left: "-59%",
                                    top: "-9%",
                                    maxWidth: "none",
                                }}
                            />
                        )}
                    </div>

                    {/* Title & Subtitle at bottom-left with smooth hover animation */}
                    <div
                        className="absolute flex flex-col"
                        style={{
                            bottom: 24,
                            left: 24,
                            maxWidth: 334,
                        }}
                    >
                        <motion.span
                            className="font-semibold"
                            animate={{
                                y: isHovered && subtitle ? -4 : 0,
                            }}
                            transition={{
                                duration: 0.5,
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            style={{
                                fontSize: 16,
                                lineHeight: "21px",
                                letterSpacing: "-0.01em",
                                color: titleColor,
                            }}
                        >
                            {title}
                        </motion.span>
                        {subtitle && (
                            <motion.span
                                className="font-medium"
                                initial={{ opacity: 0, y: 8, height: 0 }}
                                animate={{
                                    opacity: isHovered ? 1 : 0,
                                    y: isHovered ? 0 : 8,
                                    height: isHovered ? "auto" : 0,
                                    marginTop: isHovered ? 4 : 0,
                                }}
                                transition={{
                                    duration: 0.5,
                                    ease: [0.25, 0.1, 0.25, 1],
                                    opacity: { duration: 0.4 },
                                }}
                                style={{
                                    fontSize: 16,
                                    lineHeight: "21px",
                                    color: subtitleColor,
                                    overflow: "hidden",
                                }}
                            >
                                {subtitle}
                            </motion.span>
                        )}
                    </div>
                </>
            ) : (
                <>
                    {/* Non-large cards: full-bleed image */}
                    {customImage ? (
                        typeof customImage === 'function' ? customImage(isHovered) : customImage
                    ) : (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            quality={80}
                            className="card-image object-cover"
                            style={{ borderRadius: 32 }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    )}

                    {/* Dark overlay on hover */}
                    <motion.div
                        className="absolute inset-0 bg-black/20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                        style={{ borderRadius: 32 }}
                    />

                    {/* Title & Subtitle at bottom-left with smooth hover animation */}
                    <div
                        className="absolute flex flex-col"
                        style={{
                            bottom: 24,
                            left: 24,
                            maxWidth: "calc(100% - 48px)",
                        }}
                    >
                        <motion.span
                            className="font-semibold z-10"
                            animate={{
                                y: isHovered && subtitle ? -4 : 0,
                            }}
                            transition={{
                                duration: 0.5,
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            style={{
                                fontSize: 16,
                                lineHeight: "21px",
                                letterSpacing: "-0.01em",
                                color: titleColor,
                                textShadow: forceLightText ? "0 1px 2px rgba(0,0,0,0.2)" : "none",
                            }}
                        >
                            {title}
                        </motion.span>
                        {subtitle && (
                            <motion.span
                                className="font-medium z-10"
                                initial={{ opacity: 0, y: 8, height: 0 }}
                                animate={{
                                    opacity: isHovered ? 1 : 0,
                                    y: isHovered ? 0 : 8,
                                    height: isHovered ? "auto" : 0,
                                    marginTop: isHovered ? 4 : 0,
                                }}
                                transition={{
                                    duration: 0.5,
                                    ease: [0.25, 0.1, 0.25, 1],
                                    opacity: { duration: 0.4 },
                                }}
                                style={{
                                    fontSize: 16,
                                    lineHeight: "21px",
                                    color: subtitleColor,
                                    overflow: "hidden",
                                    textShadow: forceLightText ? "0 1px 2px rgba(0,0,0,0.2)" : "none",
                                }}
                            >
                                {subtitle}
                            </motion.span>
                        )}
                    </div>
                </>
            )}
        </Link>
    );
}