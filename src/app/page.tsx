// src/app/page.tsx

"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import HeroBanner from "@/components/home/HeroBanner";
import DarkModeCard from "@/components/home/DarkModeCard";
import Footer from "@/components/shared/Footer";
import BentoCard from "@/components/ui/BentoCard";
import MobileBottomNav from "@/components/shared/MobileBottomNav";
import ModeToggle from "@/components/shared/ModeToggle";
import Logo from "@/components/shared/Logo";
import ProgressTag from "@/components/shared/ProgressTag";

// Dynamically import heavy components
const ProjectCard = dynamic(() => import("@/components/home/ProjectCard"));
const AboutCard = dynamic(() => import("@/components/home/AboutCard"));
const FlightCard = dynamic(() => import("@/components/home/FlightCard"));
const ExpCard = dynamic(() => import("@/components/home/ExpCard"));
const CoachingCard = dynamic(() => import("@/components/home/CoachingCard"));
const EbookCard = dynamic(() => import("@/components/home/EbookCard"));
const CareerTimeline = dynamic(() => import("@/components/about/CareerTimeline"));
const SkillTags = dynamic(() => import("@/components/about/SkillTags"));

const ease = [0.16, 1, 0.3, 1] as const;

const cardReveal = (delay: number = 0) => ({
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease, delay: 0.2 + delay * 0.08 },
});

const scrollReveal = {
    initial: { opacity: 0, y: 30 } as const,
    whileInView: { opacity: 1, y: 0 } as const,
    transition: { duration: 0.6, ease } as const,
    viewport: { once: true, margin: "-80px" } as const,
};

/* ── Mobile project card data ─────────────────────────────────── */
const mobileProjects = [
    {
        slug: "printable-web",
        title: "Printable WebApp",
        subtitle: "Building a modern digital experience for local printing",
        image: "/images/printable-webapp/printable-card.png",
        tag: "Shipped" as const,
    },
    {
        slug: "printable-mobile",
        title: "Printable App",
        subtitle: "AI-powered mobile printing made simple",
        image: "/images/printable-app/printable-app-static.png",
        tag: "Shipped" as const,
    },
    {
        slug: "irctc-redesign",
        title: "IRCTC Rail Connect",
        subtitle: "Redesigning India's most-used train booking app",
        image: "/images/irctc/irctc-redesign-card4.png",
        tag: "Shipped" as const,
    },
    {
        slug: "aurapass",
        title: "AuraPass App",
        subtitle: "Your wallet. Every card. One place.",
        image: "/images/aurapass/aurapass-card.png",
        tag: "Shipped" as const,
    },
];

export default function Home() {
    const [showToast, setShowToast] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isTablet, setIsTablet] = useState(false);
    const [activeSection, setActiveSection] = useState<"home" | "projects" | "about" | "resources">("home");

    // Section refs for scrolling
    const homeRef = useRef<HTMLDivElement>(null);
    const projectsRef = useRef<HTMLDivElement>(null);
    const aboutRef = useRef<HTMLDivElement>(null);
    const resourcesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const check = () => {
            const w = window.innerWidth;
            setIsMobile(w < 768);
            setIsTablet(w >= 768 && w < 1025);
        };
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const isManualScroll = useRef(false);
    const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

    // Scroll spy for mobile/tablet nav
    useEffect(() => {
        if (!isMobile && !isTablet) return;

        const handleScroll = () => {
            if (isManualScroll.current) return;

            const scrollY = window.scrollY + 200;
            const sections = [
                { ref: resourcesRef, id: "resources" as const },
                { ref: aboutRef, id: "about" as const },
                { ref: projectsRef, id: "projects" as const },
                { ref: homeRef, id: "home" as const },
            ];

            for (const section of sections) {
                if (section.ref.current && section.ref.current.offsetTop <= scrollY) {
                    setActiveSection(section.id);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isMobile, isTablet]);

    const handleGetInTouch = async () => {
        try {
            await navigator.clipboard.writeText("jay.vaasanii@gmail.com");
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2000);
        } catch {
            const textArea = document.createElement("textarea");
            textArea.value = "jay.vaasanii@gmail.com";
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand("copy");
            document.body.removeChild(textArea);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2000);
        }
    };

    const handleTabChange = (tab: "home" | "projects" | "about" | "resources") => {
        setActiveSection(tab);
        isManualScroll.current = true;

        if (scrollTimeout.current) {
            clearTimeout(scrollTimeout.current);
        }

        const refMap = { home: homeRef, projects: projectsRef, about: aboutRef, resources: resourcesRef };
        refMap[tab]?.current?.scrollIntoView({ behavior: "smooth" });

        scrollTimeout.current = setTimeout(() => {
            isManualScroll.current = false;
        }, 1000);
    };

    return (
        <div
            className="relative min-h-screen h-auto pb-12 w-full overflow-x-hidden"
            style={{ backgroundColor: "var(--theme-bg)" }}
        >
            {/* ══════════════════════════════════════════════════════
                MOBILE LAYOUT (< 768px)
            ══════════════════════════════════════════════════════ */}
            <div className="block md:hidden">
                <div ref={homeRef} id="mobile-home" className="pl-4! pr-6! pt-6! flex flex-col gap-8!">

                    {/* ── HERO SECTION ──────────────────────────────── */}
                    <div className="flex flex-col gap-8 items-center">
                        {/* Header: Logo + Mode toggle */}
                        <div className="flex items-center justify-between w-full">
                            <Logo size="small" />
                            <ModeToggle className="w-[70px]! h-[36px]!" />
                        </div>

                        {/* Hero text */}
                        <div className="flex flex-col gap-4 w-full" style={{ minHeight: 520, justifyContent: "center" }}>
                            <div className="flex flex-col">
                                <motion.h1
                                    className="font-semibold"
                                    style={{
                                        fontSize: 40,
                                        lineHeight: "50px",
                                        letterSpacing: "-1.2px",
                                        color: "var(--theme-text)",
                                    }}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease }}
                                >
                                    Hi, I&apos;m Jay
                                </motion.h1>
                                <motion.h1
                                    className="font-semibold"
                                    style={{
                                        fontSize: 40,
                                        lineHeight: "50px",
                                        letterSpacing: "-1.2px",
                                        color: "var(--theme-text)",
                                    }}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease, delay: 0.1 }}
                                >
                                    I design impactful
                                </motion.h1>
                                <motion.h1
                                    className="font-semibold"
                                    style={{
                                        fontSize: 40,
                                        lineHeight: "50px",
                                        letterSpacing: "-1.2px",
                                        color: "var(--theme-text)",
                                    }}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease, delay: 0.2 }}
                                >
                                    products that scale.
                                </motion.h1>
                            </div>

                            {/* Subtext */}
                            <motion.div
                                className="flex items-center gap-[6px] flex-wrap"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, ease, delay: 0.4 }}
                            >
                                <span
                                    className="font-medium"
                                    style={{ fontSize: 14, letterSpacing: "0.28px", color: "var(--theme-text)" }}
                                >
                                    Currently at
                                </span>
                                <motion.div
                                    className="flex items-center gap-1 px-[10px] py-1"
                                    style={{
                                        backgroundColor: "var(--theme-badge-bg)",
                                        borderRadius: 78,
                                    }}
                                    animate={{ rotate: 1.48 }}
                                >
                                    <Image src="/images/gbj-logo.png" alt="GBJ" width={16} height={16} className="rounded-full" />
                                    <span className="font-medium" style={{ fontSize: 14, color: "var(--theme-text)" }}>GBJ Buzz</span>
                                </motion.div>
                                <motion.div
                                    className="flex items-center px-[10px] py-1"
                                    style={{ backgroundColor: "#AEC2FE", borderRadius: 78 }}
                                    animate={{ rotate: -2.21 }}
                                >
                                    <span className="font-medium" style={{ fontSize: 14, color: "#162456" }}>Ex-ByteUprise</span>
                                </motion.div>
                            </motion.div>

                            {/* CTA */}
                            <motion.button
                                onClick={handleGetInTouch}
                                className="flex items-center gap-2 rounded-full cursor-pointer border-0 self-start"
                                style={{
                                    height: 46,
                                    padding: "0 20px",
                                    backgroundColor: "var(--theme-cta-bg)",
                                    marginTop: 8,
                                }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, ease, delay: 0.5 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                <Image
                                    src="/images/icons/icon-mail.svg"
                                    alt=""
                                    width={16}
                                    height={14}
                                    style={{ filter: "var(--theme-icon-filter-white)" }}
                                />
                                <span className="font-medium" style={{ fontSize: 14, color: "var(--theme-cta-text)" }}>
                                    Get in touch
                                </span>
                            </motion.button>
                        </div>
                    </div>

                    {/* ── PROJECTS SECTION ──────────────────────────── */}
                    <div ref={projectsRef} id="mobile-projects" className="flex flex-col">
                        <div className="pb-6">
                            <h2
                                className="font-semibold"
                                style={{ fontSize: 24, letterSpacing: "-0.72px", color: "var(--theme-text)" }}
                            >
                                Selected Projects
                            </h2>
                        </div>

                        {mobileProjects.map((project, index) => (
                            <motion.div key={project.slug} {...scrollReveal}>
                                {index > 0 && (
                                    <div className="h-6 w-full pt-16" />
                                )}
                                <Link
                                    id={`project-card-${project.slug}`}
                                    href={`/work/${project.slug}`}
                                    className="flex flex-col gap-4"
                                    onClick={(e) => {
                                        const cardBox = e.currentTarget.firstElementChild as HTMLElement;
                                        if (cardBox) {
                                            const rect = cardBox.getBoundingClientRect();
                                            const computedStyle = window.getComputedStyle(cardBox);
                                            const bg = computedStyle.backgroundColor;
                                            (window as any).__lastClickedCardRect = {
                                                left: rect.left,
                                                top: rect.top,
                                                width: rect.width,
                                                height: rect.height,
                                                bg: bg && bg !== "rgba(0, 0, 0, 0)" ? bg : "var(--theme-bg-card)",
                                            };
                                        }
                                    }}
                                >
                                    {/* Project image */}
                                    <div
                                        className="relative w-full overflow-hidden flex items-center justify-center"
                                        style={{ height: 390, borderRadius: 32, backgroundColor: "var(--theme-bg-card)" }}
                                    >
                                        {project.slug === "printable-mobile" ? (
                                            <div className="relative w-full h-full flex items-center justify-center">
                                                <div className="relative" style={{ width: 160, height: 330 }}>
                                                    <div
                                                        className="absolute overflow-hidden bg-(--theme-bg-card)"
                                                        style={{
                                                            width: '90%',
                                                            height: '97%',
                                                            borderRadius: '24px',
                                                            top: '1.5%',
                                                            left: '5%'
                                                        }}
                                                    >
                                                        <Image
                                                            src="/images/printable-app/printable-app.gif"
                                                            alt="Printable App Demo"
                                                            fill
                                                            className="object-cover"
                                                            unoptimized
                                                        />
                                                    </div>
                                                    <Image
                                                        src="/images/printable-app/iphone-brezel.png"
                                                        alt="iPhone Bezel"
                                                        fill
                                                        className="z-10 object-contain pointer-events-none drop-shadow-xl"
                                                        style={{ scale: 1.02 }}
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 100vw"
                                            />
                                        )}
                                        {/* Progress tag */}
                                        <div className="absolute top-4 right-4">
                                            <ProgressTag tag={project.tag} />
                                        </div>
                                    </div>
                                    {/* Project info */}
                                    <div className="flex flex-col gap-1">
                                        <span
                                            className="font-semibold"
                                            style={{ fontSize: 16, lineHeight: "21px", letterSpacing: "0.16px", color: "var(--theme-text)" }}
                                        >
                                            {project.title}
                                        </span>
                                        <span
                                            style={{ fontSize: 16, lineHeight: "21px", letterSpacing: "0.16px", color: "var(--theme-text-muted)" }}
                                        >
                                            {project.subtitle}
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* ── ABOUT / PROFILE SECTION ──────────────────── */}
                    <div ref={aboutRef} id="mobile-about" className="flex flex-col gap-8">
                        <div className="h-16 w-full" />

                        {/* Profile card */}
                        <motion.div
                            className="flex flex-col gap-6 w-full"
                            style={{
                                backgroundColor: "var(--theme-bg-card)",
                                borderRadius: 32,
                                padding: 24,
                            }}
                            {...scrollReveal}
                        >
                            {/* Profile image */}
                            <Image
                                src="/images/profile.png"
                                alt="Jay Vasani"
                                width={140}
                                height={140}
                                className="rounded-full object-cover"
                            />

                            {/* Bio */}
                            <div className="flex flex-col gap-4">
                                <h2
                                    className="font-bold"
                                    style={{
                                        fontSize: 24,
                                        lineHeight: "31px",
                                        letterSpacing: "-0.12px",
                                        color: "var(--theme-text)",
                                    }}
                                >
                                    Hi there, I&apos;m Jay, a Product Designer at GBJ Buzz with 2+ years of experience in Surat.
                                </h2>

                                <div className="flex flex-col gap-4" style={{ fontSize: 20, lineHeight: "33px", letterSpacing: "0.325px", color: "var(--theme-text)" }}>
                                    <p>
                                        Currently, I&apos;m designing a SaaS product at GBJ Buzz — building scalable design systems and end-to-end UX that&apos;s already pushed user engagement up by 25%. Before this, at ByteUprise, I shipped 15+ features that drove $500K in revenue and cut onboarding drop-offs by 35%.
                                    </p>
                                    <p>
                                        I care about design that actually moves numbers — less pixel-pushing, more solving real problems. I&apos;m particularly interested in how good systems thinking can scale UX for tens of thousands of users without breaking under pressure. Certified in NN/g UX methodologies, and always nerding out over interaction patterns and accessibility.
                                    </p>
                                    <p>
                                        When I&apos;m not in Figma, I&apos;m out cycling, painting, or hunting down interesting local food somewhere new.
                                    </p>
                                </div>
                            </div>

                            {/* Skill tags */}
                            <div className="pt-6">
                                <SkillTags />
                            </div>

                            {/* Career section */}
                            <div className="flex flex-col gap-4 pt-12">
                                <div className="h-12 w-full" />
                                <h2
                                    className="font-semibold"
                                    style={{ fontSize: 24, letterSpacing: "-0.72px", color: "var(--theme-text)" }}
                                >
                                    My Career
                                </h2>
                                <CareerTimeline isMobile={true} />
                            </div>

                            <motion.div
                                className="mt-4 md:hidden!"
                                {...scrollReveal}
                            >
                                <Link
                                    href="https://drive.google.com/file/d/1soGWrNKg-5CkGL-Y1shxUM1t3blSXnF6/view?usp=drive_link"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 10,
                                        padding: 6,
                                        paddingRight: 16,
                                        borderRadius: 999,
                                        backgroundColor: "var(--theme-cta-bg)",
                                        textDecoration: "none",
                                    }}
                                >
                                    <Image
                                        src="/images/profile.png"
                                        alt="Jay Vasani"
                                        width={36}
                                        height={36}
                                        className="rounded-full object-cover"
                                        style={{ width: 36, height: 36 }}
                                    />
                                    <span
                                        style={{
                                            color: "var(--theme-cta-text)",
                                            fontSize: 14,
                                            fontWeight: 600,
                                            lineHeight: "normal",
                                        }}
                                    >
                                        View my resume
                                    </span>
                                </Link>
                            </motion.div>
                        </motion.div>

                        {/* EXP Card */}
                        <motion.div {...scrollReveal}>
                            <ExpCard />
                        </motion.div>

                        {/* Flight Card */}
                        <motion.div {...scrollReveal}>
                            <FlightCard />
                        </motion.div>
                    </div>

                    {/* ── RESOURCES SECTION ─────────────────────────── */}
                    <div ref={resourcesRef} id="mobile-resources">
                        <div className="pt-6 pb-6">
                            <h2
                                className="font-semibold"
                                style={{ fontSize: 24, letterSpacing: "-0.72px", color: "var(--theme-text)" }}
                            >
                                Reources
                            </h2>
                        </div>
                        <div className="flex flex-col gap-8">
                            <motion.div {...scrollReveal}>
                                <CoachingCard />
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <EbookCard />
                            </motion.div>
                        </div>
                    </div>

                    {/* ── FOOTER ────────────────────────────────────── */}
                    <div>
                        <Footer />
                    </div>
                </div>

                {/* Mobile bottom nav */}
                <MobileBottomNav activeTab={activeSection} onTabChange={handleTabChange} />
            </div>

            {/* ══════════════════════════════════════════════════════
                TABLET LAYOUT (768px – 1024px)
                Two content columns + one empty column, mobile-style cards
            ══════════════════════════════════════════════════════ */}
            <div className="hidden md:block lg:hidden">
                <div className="px-6! pt-8! pb-12! flex flex-col gap-8">
                    {/* ── HERO SECTION ──────────────────────────────── */}
                    <div ref={isTablet ? homeRef : undefined} id="tablet-home" className="flex flex-col gap-8 items-center">
                        <div className="flex items-center justify-between w-full">
                            <Logo size="small" />
                            <ModeToggle className="w-[70px]! h-[36px]!" />
                        </div>

                        <div className="flex flex-col gap-4 w-full" style={{ minHeight: 420, justifyContent: "center" }}>
                            <div className="flex flex-col">
                                {["Hi, I'm Jay", "I design impactful", "products that scale."].map((line, i) => (
                                    <motion.h1
                                        key={i}
                                        className="font-semibold"
                                        style={{
                                            fontSize: 48,
                                            lineHeight: "58px",
                                            letterSpacing: "-1.2px",
                                            color: "var(--theme-text)",
                                        }}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, ease, delay: i * 0.1 }}
                                    >
                                        {line}
                                    </motion.h1>
                                ))}
                            </div>

                            <motion.div
                                className="flex items-center gap-[6px] flex-wrap"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, ease, delay: 0.4 }}
                            >
                                <span className="font-medium" style={{ fontSize: 16, letterSpacing: "0.28px", color: "var(--theme-text)" }}>
                                    Currently at
                                </span>
                                <motion.div
                                    className="flex items-center gap-1 px-[10px] py-1"
                                    style={{ backgroundColor: "var(--theme-badge-bg)", borderRadius: 78 }}
                                    animate={{ rotate: 1.48 }}
                                >
                                    <Image src="/images/gbj-logo.png" alt="GBJ" width={16} height={16} className="rounded-full" />
                                    <span className="font-medium" style={{ fontSize: 14, color: "var(--theme-text)" }}>GBJ Buzz</span>
                                </motion.div>
                                <motion.div
                                    className="flex items-center px-[10px] py-1"
                                    style={{ backgroundColor: "#AEC2FE", borderRadius: 78 }}
                                    animate={{ rotate: -2.21 }}
                                >
                                    <span className="font-medium" style={{ fontSize: 14, color: "#162456" }}>Ex-ByteUprise</span>
                                </motion.div>
                            </motion.div>

                            <motion.button
                                onClick={handleGetInTouch}
                                className="flex items-center gap-2 rounded-full cursor-pointer border-0 self-start"
                                style={{ height: 46, padding: "0 20px", backgroundColor: "var(--theme-cta-bg)", marginTop: 8 }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, ease, delay: 0.5 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                <Image src="/images/icons/icon-mail.svg" alt="" width={16} height={14} style={{ filter: "var(--theme-icon-filter-white)" }} />
                                <span className="font-medium" style={{ fontSize: 14, color: "var(--theme-cta-text)" }}>Get in touch</span>
                            </motion.button>
                        </div>
                    </div>

                    {/* ── PROJECTS — 2-col grid ──────────────────────── */}
                    <div ref={isTablet ? projectsRef : undefined} id="tablet-projects" className="flex flex-col">
                        <div className="pb-6">
                            <h2 className="font-semibold" style={{ fontSize: 24, letterSpacing: "-0.72px", color: "var(--theme-text)" }}>
                                Selected Projects
                            </h2>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            {mobileProjects.map((project) => (
                                <motion.div key={project.slug} {...scrollReveal}>
                                    <Link
                                        id={`tablet-project-card-${project.slug}`}
                                        href={`/work/${project.slug}`}
                                        className="flex flex-col gap-4"
                                        onClick={(e) => {
                                            const cardBox = e.currentTarget.firstElementChild as HTMLElement;
                                            if (cardBox) {
                                                const rect = cardBox.getBoundingClientRect();
                                                const computedStyle = window.getComputedStyle(cardBox);
                                                const bg = computedStyle.backgroundColor;
                                                (window as any).__lastClickedCardRect = {
                                                    left: rect.left, top: rect.top, width: rect.width, height: rect.height,
                                                    bg: bg && bg !== "rgba(0, 0, 0, 0)" ? bg : "var(--theme-bg-card)",
                                                };
                                            }
                                        }}
                                    >
                                        <div
                                            className="relative w-full overflow-hidden flex items-center justify-center"
                                            style={{ height: 320, borderRadius: 24, backgroundColor: "var(--theme-bg-card)" }}
                                        >
                                            {project.slug === "printable-mobile" ? (
                                                <div className="relative w-full h-full flex items-center justify-center">
                                                    <div className="relative" style={{ width: 130, height: 270 }}>
                                                        <div
                                                            className="absolute overflow-hidden bg-(--theme-bg-card)"
                                                            style={{ width: '90%', height: '97%', borderRadius: '20px', top: '1.5%', left: '5%' }}
                                                        >
                                                            <Image src="/images/printable-app/printable-app.gif" alt="Printable App Demo" fill className="object-cover" unoptimized />
                                                        </div>
                                                        <Image src="/images/printable-app/iphone-brezel.png" alt="iPhone Bezel" fill quality={80} className="z-10 object-contain pointer-events-none drop-shadow-xl" style={{ scale: 1.02 }} />
                                                    </div>
                                                </div>
                                            ) : (
                                                <Image src={project.image} alt={project.title} fill quality={80} className="object-cover" sizes="(max-width: 1024px) 50vw" />
                                            )}
                                            <div className="absolute top-4 right-4">
                                                <ProgressTag tag={project.tag} />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="font-semibold" style={{ fontSize: 16, lineHeight: "21px", letterSpacing: "0.16px", color: "var(--theme-text)" }}>
                                                {project.title}
                                            </span>
                                            <span style={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.16px", color: "var(--theme-text-muted)" }}>
                                                {project.subtitle}
                                            </span>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* ── ABOUT — 2-col grid ────────────────────────── */}
                    <div ref={isTablet ? aboutRef : undefined} id="tablet-about" className="flex flex-col gap-8">
                        <div className="h-8 w-full" />
                        <div className="grid grid-cols-2 gap-6">
                            {/* Left column: Profile card */}
                            <motion.div
                                className="flex flex-col gap-6 w-full"
                                style={{ backgroundColor: "var(--theme-bg-card)", borderRadius: 32, padding: 24 }}
                                {...scrollReveal}
                            >
                                <Image src="/images/profile.png" alt="Jay Vasani" width={120} height={120} quality={80} className="rounded-full object-cover" />
                                <div className="flex flex-col gap-4">
                                    <h2 className="font-bold" style={{ fontSize: 20, lineHeight: "28px", letterSpacing: "-0.12px", color: "var(--theme-text)" }}>
                                        Hi there, I&apos;m Jay, a Product Designer at GBJ Buzz with 2+ years of experience in Surat.
                                    </h2>
                                    <div className="flex flex-col gap-3" style={{ fontSize: 16, lineHeight: "26px", letterSpacing: "0.325px", color: "var(--theme-text)" }}>
                                        <p>Currently, I&apos;m designing a SaaS product at GBJ Buzz — building scalable design systems and end-to-end UX that&apos;s already pushed user engagement up by 25%.</p>
                                        <p>I care about design that actually moves numbers — less pixel-pushing, more solving real problems.</p>
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <SkillTags />
                                </div>
                                <div className="flex flex-col gap-4 pt-8">
                                    <h2 className="font-semibold" style={{ fontSize: 20, letterSpacing: "-0.72px", color: "var(--theme-text)" }}>My Career</h2>
                                    <CareerTimeline isMobile={true} />
                                </div>
                            </motion.div>

                            {/* Right column: Exp, Flight, Coaching, Ebook */}
                            <div className="flex flex-col gap-6">
                                <motion.div {...scrollReveal}>
                                    <ExpCard />
                                </motion.div>
                                <motion.div {...scrollReveal}>
                                    <FlightCard />
                                </motion.div>
                                <motion.div {...scrollReveal}>
                                    <CoachingCard />
                                </motion.div>
                                <motion.div {...scrollReveal}>
                                    <EbookCard />
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Resources scroll anchor (cards are in the About right column) */}
                    <div ref={isTablet ? resourcesRef : undefined} id="tablet-resources" />

                    {/* ── FOOTER ──────────────────────────────────── */}
                    <div>
                        <Footer />
                    </div>
                </div>

                {/* Tablet bottom nav */}
                <MobileBottomNav activeTab={activeSection} onTabChange={handleTabChange} />
            </div>

            {/* ══════════════════════════════════════════════════════
                DESKTOP LAYOUT (≥ 1025px) — Bento grid
            ══════════════════════════════════════════════════════ */}
            <div className="hidden lg:block">
                <div className="mx-auto pl-[clamp(24px,2.5vw,48px)]! pr-0! pt-12! w-full" style={{ minHeight: "clamp(1200px, 95vw, 1750px)" }}>
                    <div data-bento-grid className="grid grid-cols-[627fr_436fr_625fr_100px] gap-[clamp(16px,2vw,40px)] items-start"
                        style={{
                            width: "calc(100% + 60px)", maxWidth: "none"
                        }}
                    >
                        {/* ══════════════════════════════════════════════════════
                  COLUMN 1: Hero, About/Flight, Coaching, Ebook
                  ══════════════════════════════════════════════════════ */}
                        <div className="flex flex-col gap-[clamp(16px,2vw,40px)] w-full">
                            <BentoCard cardId="hero" noScale>
                                <HeroBanner onGetInTouch={handleGetInTouch} />
                            </BentoCard>
                            <motion.div
                                className="grid grid-cols-2 gap-[clamp(16px,2vw,40px)]"
                                {...scrollReveal}
                            >
                                <BentoCard cardId="about">
                                    <AboutCard />
                                </BentoCard>
                                <BentoCard cardId="flight">
                                    <FlightCard />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="coaching">
                                    <CoachingCard />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="ebook">
                                    <EbookCard />
                                </BentoCard>
                            </motion.div>
                        </div>

                        {/* ══════════════════════════════════════════════════════
                  COLUMN 2: Printable App + IRCTC Rail Connect
                  ══════════════════════════════════════════════════════ */}
                        <div className="flex flex-col gap-[clamp(16px,2vw,40px)] w-full">
                            <motion.div {...cardReveal(0)}>
                                <BentoCard cardId="printable-mobile" isProject>
                                    <ProjectCard
                                        slug="printable-mobile"
                                        title="Printable App"
                                        subtitle="AI-powered mobile printing made simple"
                                        image="/images/printable-app/printable-app-static.png"
                                        tag="Beta"
                                        variant="large"
                                        customImage={(isHovered) => (
                                            <div className="relative w-full h-full flex items-center justify-center">
                                                <div
                                                    className="absolute overflow-hidden bg-(--theme-bg-card)"
                                                    style={{
                                                        width: '90%',
                                                        height: '97%',
                                                        borderRadius: '34px',
                                                    }}
                                                >
                                                    <Image
                                                        src={isHovered ? "/images/printable-app/printable-app.gif" : "/images/printable-app/printable-app-fixed.png"}
                                                        alt="Printable App Demo"
                                                        fill
                                                        className="object-cover"
                                                        unoptimized={isHovered}
                                                    />
                                                </div>
                                                <Image
                                                    src="/images/printable-app/iphone-brezel.png"
                                                    alt="iPhone Bezel"
                                                    fill
                                                    className="z-10 object-contain pointer-events-none drop-shadow-xl"
                                                    style={{ scale: 1.02 }}
                                                />
                                            </div>
                                        )}
                                    />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="irctc" isProject>
                                    <ProjectCard
                                        slug="irctc-redesign"
                                        title="IRCTC Rail Connect"
                                        subtitle="Redesigning India's most-used train booking app"
                                        image="/images/irctc/irctc-redesign-card4.png"
                                        tag="Personal"
                                        variant="medium"
                                        forceLightText={true}
                                    />
                                </BentoCard>
                            </motion.div>
                        </div>

                        {/* ══════════════════════════════════════════════════════
                  COLUMN 3: Printable-webapp + AuraPass APP
                  ══════════════════════════════════════════════════════ */}
                        <div className="flex flex-col gap-[clamp(16px,2vw,40px)] w-full">
                            <motion.div {...cardReveal(1)}>
                                <BentoCard cardId="dark-mode">
                                    <DarkModeCard />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...cardReveal(2)}>
                                <BentoCard cardId="printable-webapp" isProject>
                                    <ProjectCard
                                        slug="printable-web"
                                        title="Printable WebApp"
                                        subtitle="Building a modern digital experience for local printing"
                                        image="/images/printable-webapp/printable-card.png"
                                        tag="Shipped"
                                        variant="wide"
                                        forceLightText={true}
                                    />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="exp">
                                    <ExpCard />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="aurapass" isProject>
                                    <ProjectCard
                                        slug="aurapass"
                                        title="AuraPass App"
                                        subtitle="Your wallet. Every card. One place."
                                        image="/images/aurapass/aurapass-card.png"
                                        tag="Personal"
                                        variant="wide-short"
                                        forceLightText={true}
                                    />
                                </BentoCard>
                            </motion.div>
                        </div>

                        {/* ══════════════════════════════════════════════════════
                  COLUMN 4: Empty Cards - Flush to right edge
                  ══════════════════════════════════════════════════════ */}
                        <div className="flex flex-col gap-[clamp(16px,2vw,40px)] w-full">
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="empty-1">
                                    <div
                                        className="w-full project-card bg-(--theme-bg-card) rounded-card transition-all duration-300"
                                        style={{
                                            height: "clamp(280px, 22vw, 400px)",
                                        }}
                                    />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="empty-2">
                                    <div
                                        className="w-full project-card bg-(--theme-bg-card) rounded-card transition-all duration-300"
                                        style={{
                                            height: "clamp(220px, 16vw, 300px)",
                                        }}
                                    />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="empty-3">
                                    <div
                                        className="w-full project-card bg-(--theme-bg-card) rounded-card transition-all duration-300"
                                        style={{
                                            height: "clamp(220px, 16vw, 300px)",
                                        }}
                                    />
                                </BentoCard>
                            </motion.div>
                            <motion.div {...scrollReveal}>
                                <BentoCard cardId="empty-4">
                                    <div
                                        className="w-full project-card bg-(--theme-bg-card) rounded-card transition-all duration-300"
                                        style={{
                                            height: "clamp(220px, 16vw, 300px)",
                                        }}
                                    />
                                </BentoCard>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* ── FOOTER ────────────────────────────────────────────── */}
                <Footer />
            </div>

            {/* ── TOAST ─────────────────────────────────────────────── */}
            <AnimatePresence>
                {showToast && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
                    >
                        <div
                            className="flex items-center gap-2 px-5! py-3! rounded-full shadow-lg"
                            style={{
                                backgroundColor: "var(--theme-toast-bg)",
                                border: "1px solid var(--theme-toast-border)",
                            }}
                        >
                            <span
                                className="font-medium whitespace-nowrap"
                                style={{ fontSize: 16, letterSpacing: "-0.01em", color: "var(--theme-toast-text)" }}
                            >
                                Email copied to clipboard!
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}