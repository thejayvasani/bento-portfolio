// src/components/project/ProjectHeader.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { type Project } from "@/data/projects";
import Logo from "@/components/shared/Logo";
import ProgressTag from "@/components/shared/ProgressTag";
import ExternalLinkPill from "@/components/shared/ExternalLinkPill";

interface ProjectHeaderProps {
  project: Project;
}

export default function ProjectHeader({ project }: ProjectHeaderProps) {
  const [isDark, setIsDark] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const theme = document.documentElement.getAttribute("data-theme");
    setIsDark(theme !== "light");

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "data-theme") {
          const newTheme = document.documentElement.getAttribute("data-theme");
          setIsDark(newTheme !== "light");
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  // Reset error state when logoSrc changes
  useEffect(() => {
    setImgError(false);
  }, [project.logoSrc, project.logoLightSrc]);

  // Choose the right logo based on theme
  const currentLogoSrc = isDark
    ? project.logoSrc
    : (project.logoLightSrc || project.logoSrc);

  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Subheader row: Logo + ProgressTag */}
      <div className="flex items-center justify-between w-full">
        {currentLogoSrc && !imgError ? (
          <div className="relative" style={{ height: 40, width: 120 }}>
            <Image
              src={currentLogoSrc}
              alt={`${project.title} logo`}
              fill
              style={{
                objectFit: "contain",
                objectPosition: "left",
                transition: "opacity 0.3s ease",
              }}
              onError={() => setImgError(true)}
            />
          </div>
        ) : (
          <Logo />
        )}
        <ProgressTag tag={project.tag as any} />
      </div>

      {/* Title */}
      <h1
        className="font-semibold text-[28px] md:text-[40px] leading-[36px] md:leading-[60px]"
        style={{
          letterSpacing: "-0.02em",
          maxWidth: 435,
          color: "var(--theme-text)",
        }}
      >
        {project.title}
      </h1>

      {/* Subtitle */}
      <p
        className="font-medium"
        style={{
          fontSize: 20,
          lineHeight: "30px",
          color: "var(--theme-text-muted)",
        }}
      >
        {project.subtitle}
      </p>

      {/* Description paragraphs */}
      <div className="flex flex-col gap-[16px]">
        {project.description.map((paragraph, index) => (
          <p
            key={index}
            className="font-medium"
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

      {/* External link pill */}
      {project.linkText && (
        <div className="mt-[8px]">
          <ExternalLinkPill
            text={project.linkText}
            href={project.linkUrl ?? "#"}
          />
        </div>
      )}
    </div>
  );
}