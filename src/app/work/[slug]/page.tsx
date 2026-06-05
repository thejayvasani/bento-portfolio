// src/app/work/[slug]/page.tsx

"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import UserFlow from "@/components/project/UserFlow";

import { getProject } from "@/data/projects";
import ModeToggle from "@/components/shared/ModeToggle";
import CloseButton from "@/components/shared/CloseButton";
import Logo from "@/components/shared/Logo";
import ExternalLinkPill from "@/components/shared/ExternalLinkPill";

import ProjectHeader from "@/components/project/ProjectHeader";
import ProjectMeta from "@/components/project/ProjectMeta";
import ContentSection from "@/components/project/ContentSection";
import BulletGrid from "@/components/project/BulletGrid";
import NestedFeature from "@/components/project/NestedFeature";

export default function ProjectPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const project = getProject(slug);

  /* ── 404 state ──────────────────────────────────────────────── */
  if (!project) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-screen gap-[16px] px-6"
        style={{ backgroundColor: "var(--theme-bg)" }}
      >
        <h1
          className="font-semibold text-center"
          style={{ fontSize: 40, lineHeight: "60px", color: "var(--theme-text)" }}
        >
          Project not found
        </h1>
        <p className="text-center" style={{ fontSize: 16, lineHeight: "26px", color: "var(--theme-text-muted)" }}>
          The project you&apos;re looking for doesn&apos;t exist.
        </p>
      </div>
    );
  }

  // Helper function to render section content based on type
  const renderSection = (section: any, index: number) => {
    switch (section.type) {
      case "text":
        return (
          <ContentSection
            key={index}
            title={section.title}
            body={section.body}
          />
        );

      case "bullets":
        return (
          <ContentSection
            key={index}
            title={section.title}
            body={section.body}
          >
            {section.items && section.items.length > 0 && (
              <div className="flex flex-col gap-[20px] mt-[8px]">
                {section.items.map((item: any, i: number) => (
                  <div key={i} className="flex flex-col gap-[4px]">
                    <span
                      className="font-semibold"
                      style={{ fontSize: 16, lineHeight: "26px", color: "var(--theme-text)" }}
                    >
                      {item.title}
                    </span>
                    {item.body && (
                      <span
                        style={{
                          fontSize: 16,
                          lineHeight: "26px",
                          color: "var(--theme-text-muted)",
                        }}
                      >
                        {item.body}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </ContentSection>
        );

      case "bullet-grid":
        return (
          <BulletGrid
            key={index}
            items={
              (section.items ?? []).filter(
                (item: any): item is { icon: string; title: string } =>
                  !!item.icon && !!item.title
              )
            }
          />
        );

      case "nested-features":
        return (
          <div key={index} className="flex flex-col gap-[40px]">
            {(section.items ?? []).map((item: any, i: number) => (
              <NestedFeature
                key={i}
                icon={item.icon ?? ""}
                title={item.title}
                body={item.body ?? ""}
              />
            ))}
          </div>
        );

      case "user-flow":
        return (
          <UserFlow
            key={index}
            steps={section.steps}
            title={section.title || "User Flow"}
          />
        );

      case "image":
        const isVideo = section.src?.endsWith(".webm") || section.src?.endsWith(".mp4");

        if (section.deviceFrame) {
          return (
            <motion.div
              key={index}
              className="w-full overflow-hidden relative flex flex-col items-center justify-center bg-(--theme-bg-card) rounded-card"
              style={{ height: "clamp(280px, 50vw, 400px)" }}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="relative mt-2" style={{ width: "clamp(120px, 20vw, 158px)", height: "clamp(240px, 40vw, 320px)" }}>
                <div
                  className="absolute overflow-hidden bg-(--theme-bg-card)"
                  style={{
                    width: '90%',
                    height: '97%',
                    borderRadius: '22px',
                    top: '1.5%',
                    left: '5%'
                  }}
                >
                  {isVideo ? (
                    <video
                      src={section.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <Image
                      src={section.src}
                      alt={section.alt || "Project image"}
                      fill
                      className="object-cover"
                      unoptimized={section.src?.endsWith('.gif')}
                    />
                  )}
                </div>
                <Image
                  src="/images/printable-app/iphone-brezel.png"
                  alt="iPhone Bezel"
                  fill
                  className="z-10 object-contain pointer-events-none drop-shadow-xl"
                  style={{ scale: 1.02 }}
                />
              </div>
              {section.caption && (
                <div className="absolute bottom-0 w-full p-4 text-center border-t border-(--theme-border) bg-(--theme-bg-card)">
                  <p style={{ color: "var(--theme-text-muted)", fontSize: 14 }}>{section.caption}</p>
                </div>
              )}
            </motion.div>
          );
        }

        return (
          <motion.div
            key={index}
            className="w-full overflow-hidden relative"
            style={{
              height: "clamp(250px, 50vw, 400px)",
              borderRadius: 32,
              backgroundColor: "#676767",
            }}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true, margin: "-80px" }}
          >
            {section.src && (
              <Image
                src={section.src}
                alt={section.alt || "Project image"}
                fill
                className="object-cover"
              />
            )}
            {section.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/50 to-transparent">
                <p className="text-white text-sm">{section.caption}</p>
              </div>
            )}
          </motion.div>
        );

      case "divider":
        return (
          <div
            key={index}
            className="w-full"
            style={{
              height: 1,
              backgroundColor: "var(--theme-border)",
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      className="relative min-h-screen"
      style={{ backgroundColor: "var(--theme-bg)" }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* ── Top-right controls ─────────────────────────────────── */}
      <div
        className="fixed right-4 md:right-[32px] z-50 flex gap-3 md:gap-[16px] items-center"
        style={{ top: "clamp(16px, 3vw, 32px)" }}
      >
        <div className="hidden md:block">
          <ModeToggle />
        </div>
        <CloseButton />
      </div>

      {/* ── Main content column ────────────────────────────────── */}
      <div
        className="px-4 md:px-[24px] pt-[96px] md:pt-[112px]"
        style={{
          maxWidth: 860,
          paddingBottom: "clamp(40px, 6vw, 60px)",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        {/* ── 1. Project Header (with project-specific logo) ───── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <ProjectHeader project={project} />
        </motion.div>
      </div>

      {/* ── 2. Hero images (wider container) ────────────────────── */}
      {project.heroImages && project.heroImages.length > 0 ? (
        <motion.div
          className="px-4 md:px-[24px]"
          style={{ maxWidth: 1100, marginLeft: "auto", marginRight: "auto" }}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Mobile: horizontal scrollable, Desktop: 3-col grid */}
          <div className="hidden md:grid grid-cols-3 gap-4 w-full">
            {project.heroImages.map((img, index) => (
              <div
                key={index}
                className="w-full overflow-hidden relative"
                style={{
                  height: 560,
                  borderRadius: 32,
                  backgroundColor: "var(--theme-bg-card)",
                  transition: "background-color 0.3s ease, border-color 0.3s ease",
                }}
              >
                <Image
                  src={img}
                  alt={`${project.title} screenshot ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>

          {/* Mobile: vertical column */}
          <div className="md:hidden flex flex-col gap-4 w-full pb-2">
            {project.heroImages.map((img, index) => (
              <div
                key={index}
                className="w-full overflow-hidden relative"
                style={{
                  aspectRatio: "160 / 339", // Standard mobile screen aspect ratio
                  borderRadius: 24,
                  backgroundColor: "var(--theme-bg-card)",
                }}
              >
                <Image
                  src={img}
                  alt={`${project.title} screenshot ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </motion.div>
      ) : project.heroImage ? (
        <motion.div
          className="px-4 md:px-[24px]"
          style={{ maxWidth: 1100, marginLeft: "auto", marginRight: "auto" }}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <div
            className="w-full overflow-hidden relative flex items-center justify-center"
            style={{
              height: "clamp(350px, 60vw, 500px)",
              borderRadius: "clamp(24px, 3vw, 32px)",
              backgroundColor: "var(--theme-bg-card)",
              transition: "background-color 0.3s ease",
            }}
          >
            {project.hasDeviceFrame && project.heroImage ? (
              <div className="relative" style={{ width: "clamp(160px, 25vw, 218px)", height: "clamp(320px, 50vw, 440px)" }}>
                <div
                  className="absolute overflow-hidden bg-(--theme-bg-card)"
                  style={{
                    width: '90%',
                    height: '97%',
                    borderRadius: '30px',
                    top: '1.5%',
                    left: '5%'
                  }}
                >
                  {project.heroImage.endsWith('.webm') || project.heroImage.endsWith('.mp4') ? (
                    <video
                      src={project.heroImage}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover"
                      unoptimized={project.heroImage.endsWith('.gif')}
                    />
                  )}
                </div>
                <Image
                  src="/images/printable-app/iphone-brezel.png"
                  alt="iPhone Bezel"
                  fill
                  className="z-10 object-contain pointer-events-none drop-shadow-xl"
                  style={{ scale: 1.02 }}
                />
              </div>
            ) : project.heroImage ? (
              project.heroImage.endsWith('.webm') || project.heroImage.endsWith('.mp4') ? (
                <div className={`relative w-full h-full flex items-center justify-center ${project.containHeroImage ? 'p-4 md:p-16' : ''}`}>
                  <video
                    src={project.heroImage}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={project.containHeroImage ? 'max-w-full max-h-full w-auto h-auto drop-shadow-2xl rounded-2xl overflow-hidden' : 'w-full h-full object-cover'}
                  />
                </div>
              ) : (
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  className={project.containHeroImage ? "object-contain p-4 md:p-16 drop-shadow-2xl" : "object-cover"}
                  priority
                />
              )
            ) : null}
          </div>
        </motion.div>
      ) : null}

      {/* ── Content column (narrower) ──────────────────────────── */}
      <div
        className="px-4 md:px-[24px] flex flex-col gap-10 md:gap-[48px]"
        style={{
          maxWidth: 860,
          paddingTop: "clamp(32px, 5vw, 48px)",
          paddingBottom: "clamp(60px, 10vw, 80px)",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        {/* ── 3. Project Meta ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <ProjectMeta meta={project.meta} />
        </motion.div>

        {/* ── 4. Dynamic Sections ──────────────────────────────── */}
        {project.sections.map((section, index) => renderSection(section, index))}

        {/* ── External link for impact section ─────────────────── */}
        {project.linkText && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <ExternalLinkPill
              text={project.linkText}
              href={project.linkUrl ?? "#"}
            />
          </motion.div>
        )}

        {/* ── Footer with JV Logo ──────────────────────────────── */}
        <motion.div
          className="flex justify-center pt-[40px] pb-[20px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <Logo />
        </motion.div>
      </div>
    </motion.div>
  );
}