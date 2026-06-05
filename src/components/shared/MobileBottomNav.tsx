"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type NavTab = "home" | "projects" | "about" | "resources";

interface MobileBottomNavProps {
  activeTab?: NavTab;
  onTabChange?: (tab: NavTab) => void;
}

const tabs: { id: NavTab; label: string; icon: string; iconActive: string }[] = [
  {
    id: "home",
    label: "Home",
    icon: "/images/icons/mobile-nav/icon-home.svg",
    iconActive: "/images/icons/mobile-nav/icon-home-active.svg",
  },
  {
    id: "projects",
    label: "Projects",
    icon: "/images/icons/mobile-nav/icon-folder.svg",
    iconActive: "/images/icons/mobile-nav/icon-folder-active.svg",
  },
  {
    id: "about",
    label: "About",
    icon: "/images/icons/mobile-nav/icon-profile.svg",
    iconActive: "/images/icons/mobile-nav/icon-profile-active.svg",
  },
  {
    id: "resources",
    label: "Resources",
    icon: "/images/icons/mobile-nav/icon-more.svg",
    iconActive: "/images/icons/mobile-nav/icon-more-active.svg",
  },
];

export default function MobileBottomNav({ activeTab = "home", onTabChange }: MobileBottomNavProps) {
  const [current, setCurrent] = useState<NavTab>(activeTab);

  useEffect(() => {
    setCurrent(activeTab);
  }, [activeTab]);

  const handleTap = (tab: NavTab) => {
    setCurrent(tab);
    onTabChange?.(tab);
  };

  return (
    <>
      <motion.nav
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        style={{
          paddingBottom: "max(12px, env(safe-area-inset-bottom))",
          paddingTop: 12,
          // background: "linear-gradient(to top, rgba(21,22,26,0.98) 0%, rgba(21,22,26,0.92) 100%)",
        }}
      >
        <div className="flex items-center justify-center">
          <motion.div
            layout
            className="flex items-center gap-[6px]"
            style={{
              backgroundColor: "var(--theme-nav-bg)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderRadius: 999,
              padding: 8,
              border: "1px solid var(--theme-nav-border)",
              boxShadow: "var(--theme-nav-shadow)",
            }}
          >
            {tabs.map((tab) => {
              const isActive = current === tab.id;

              return (
                <motion.button
                  layout
                  key={tab.id}
                  onClick={() => handleTap(tab.id)}
                  className="relative flex items-center justify-center border-0 outline-0 cursor-pointer"
                  style={{
                    background: "transparent",
                    padding: 0,
                    WebkitTapHighlightColor: "transparent",
                  }}
                  aria-label={tab.label}
                >
                  <motion.div
                    layout
                    initial={false}
                    animate={{
                      backgroundColor: isActive ? "var(--theme-nav-active-bg)" : "rgba(255, 255, 255, 0)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                    className="flex items-center justify-center overflow-hidden"
                    style={{
                      borderRadius: 999,
                      height: 40,
                      padding: "0 14px",
                    }}
                  >
                    <motion.div layout className="flex items-center justify-center shrink-0">
                      <Image
                        src={isActive ? tab.iconActive : tab.icon}
                        alt=""
                        width={16}
                        height={16}
                        style={{
                          opacity: isActive ? 1 : 0.7,
                          filter: isActive ? "var(--theme-nav-active-icon-filter)" : "var(--theme-nav-inactive-icon-filter)",
                          transition: "opacity 0.2s, filter 0.2s",
                        }}
                      />
                    </motion.div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ width: 0, opacity: 0 }}
                          animate={{ width: "auto", opacity: 1 }}
                          exit={{ width: 0, opacity: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 30,
                            opacity: { duration: 0.2 },
                          }}
                          className="overflow-hidden"
                        >
                          <span
                            className="font-medium inline-block pl-[6px]"
                            style={{
                              fontSize: 14,
                              lineHeight: "20px",
                              color: "var(--theme-nav-active-text)",
                              letterSpacing: "0.14px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {tab.label}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </motion.nav>
    </>
  );
}