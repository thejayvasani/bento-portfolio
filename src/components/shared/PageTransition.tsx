"use client";

import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState, useRef } from "react";
import gsap from "gsap";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [exitingElement, setExitingElement] = useState<ReactNode | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const exitingContainerRef = useRef<HTMLDivElement>(null);
  
  const prevPathname = useRef(pathname);
  const isTransitioning = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  
  const enterTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const exitTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Track the most recent children to handle updates accurately
  const latestChildren = useRef(children);
  latestChildren.current = children;

  useEffect(() => {
    return () => {
      if (enterTimeoutRef.current) clearTimeout(enterTimeoutRef.current);
      if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
      if (tlRef.current) tlRef.current.kill();
    };
  }, []);

  useEffect(() => {
    // If route hasn't changed, sync children (e.g. data updates)
    if (pathname === prevPathname.current) {
      if (!isTransitioning.current) {
        setDisplayChildren(latestChildren.current);
      }
      return;
    }

    const fromPath = prevPathname.current;
    const toPath = pathname;

    // Route changed - lock and setup
    isTransitioning.current = true;
    
    // Clear timeouts and timelines from previous transition if any
    if (enterTimeoutRef.current) clearTimeout(enterTimeoutRef.current);
    if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
    if (tlRef.current) {
      tlRef.current.kill();
    }

    const isEnteringProject = toPath.startsWith("/work/");
    const isExitingProject = fromPath.startsWith("/work/") && !toPath.startsWith("/work/");
    const lastRect = (window as any).__lastClickedCardRect;

    if (isEnteringProject && lastRect) {
      // Clear the global rect so subsequent refreshes don't re-trigger it
      (window as any).__lastClickedCardRect = null;
      prevPathname.current = pathname;

      // Swap to the new children immediately, but keep its inner elements transparent at start
      setDisplayChildren(latestChildren.current);

      enterTimeoutRef.current = setTimeout(() => {
        if (!containerRef.current) {
          isTransitioning.current = false;
          return;
        }

        // 1. Initial styles: match the clicked card exactly
        gsap.set(containerRef.current, {
          position: "fixed",
          zIndex: 50,
          left: lastRect.left,
          top: lastRect.top,
          width: lastRect.width,
          height: lastRect.height,
          borderRadius: "32px",
          overflow: "hidden",
          backgroundColor: lastRect.bg,
        });

        // Hide all child elements of the new page initially, so they fade in
        const innerElements = containerRef.current.children;
        if (innerElements) {
          gsap.set(innerElements, { opacity: 0 });
        }

        const tl = gsap.timeline({
          onComplete: () => {
            isTransitioning.current = false;
            // Clean up GSAP styles so it doesn't conflict with other CSS
            gsap.set(containerRef.current, { clearProps: "all" });
            setDisplayChildren(latestChildren.current);
          }
        });
        tlRef.current = tl;

        // 2. Animate morph wrapper to full screen
        tl.to(containerRef.current, {
          left: 0,
          top: 0,
          width: "100vw",
          height: "100vh",
          borderRadius: "0px",
          duration: 0.5,
          ease: "power4.out",
        });

        // 3. Fade in page content
        if (innerElements) {
          tl.to(innerElements, {
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
          }, "-=0.25");
        }
      }, 20);

    } else if (isExitingProject) {
      const slug = fromPath.replace("/work/", "");
      
      // 1. Set the exiting overlay state using current displayChildren (detail page)
      setExitingElement(displayChildren);
      
      // 2. Immediately render the new page (home page) in the background
      setDisplayChildren(latestChildren.current);
      prevPathname.current = pathname;

      // Small delay to let Next.js render the home page and restore scroll position
      exitTimeoutRef.current = setTimeout(() => {
        const card = document.getElementById(`project-card-${slug}`);
        let targetRect = lastRect;

        if (card) {
          const rect = card.getBoundingClientRect();
          const computedStyle = window.getComputedStyle(card);
          const bg = computedStyle.backgroundColor;
          targetRect = {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            bg: bg && bg !== "rgba(0, 0, 0, 0)" ? bg : "var(--theme-bg-card)",
          };
        }

        if (targetRect && exitingContainerRef.current) {
          const innerElements = exitingContainerRef.current.children;

          // Set initial full screen state for exiting page
          gsap.set(exitingContainerRef.current, {
            position: "fixed",
            zIndex: 100,
            left: 0,
            top: 0,
            width: "100vw",
            height: "100vh",
            borderRadius: "0px",
            overflow: "hidden",
          });

          const tl = gsap.timeline({
            onComplete: () => {
              setExitingElement(null);
              isTransitioning.current = false;
            }
          });
          tlRef.current = tl;

          // Fade out the inner content of the detail page
          if (innerElements) {
            tl.to(innerElements, {
              opacity: 0,
              duration: 0.15,
              ease: "power2.inOut",
            });
          }

          // Shrink the overlay container back to the card dimensions
          tl.to(exitingContainerRef.current, {
            left: targetRect.left,
            top: targetRect.top,
            width: targetRect.width,
            height: targetRect.height,
            borderRadius: "32px",
            backgroundColor: targetRect.bg,
            duration: 0.45,
            ease: "power3.inOut",
          }, "-=0.1");

        } else {
          // Fallback exit if card not found
          if (exitingContainerRef.current) {
            gsap.to(exitingContainerRef.current, {
              opacity: 0,
              scale: 1.05,
              filter: "blur(10px)",
              duration: 0.3,
              ease: "power2.inOut",
              onComplete: () => {
                setExitingElement(null);
                isTransitioning.current = false;
              }
            });
          } else {
            setExitingElement(null);
            isTransitioning.current = false;
          }
        }
      }, 50);

    } else {
      // Standard page transition fallback for non-project pages
      prevPathname.current = pathname;

      const tl = gsap.timeline({
        onComplete: () => {
          isTransitioning.current = false;
          gsap.set(containerRef.current, { clearProps: "all" });
          setDisplayChildren(latestChildren.current);
        }
      });
      tlRef.current = tl;

      tl.to(containerRef.current, {
        opacity: 0,
        scale: 1.03,
        filter: "blur(10px)",
        duration: 0.25,
        ease: "power2.inOut",
        onComplete: () => {
          setDisplayChildren(latestChildren.current);
        }
      });

      tl.fromTo(
        containerRef.current,
        { opacity: 0, scale: 0.96, filter: "blur(10px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.4,
          ease: "power3.out",
        }
      );
    }

  }, [pathname]);

  return (
    <>
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          transformOrigin: "top center",
        }}
      >
        {displayChildren}
      </div>

      {exitingElement && (
        <div
          ref={exitingContainerRef}
          style={{
            position: "fixed",
            zIndex: 100,
            left: 0,
            top: 0,
            width: "100vw",
            height: "100vh",
            overflow: "hidden",
            transformOrigin: "top center",
            pointerEvents: "none",
          }}
        >
          {exitingElement}
        </div>
      )}
    </>
  );
}
