"use client";

import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { type CursorVariant } from "@/components/ui/CustomCursor";

interface CursorContextType {
  cursorVariant: CursorVariant;
  setCursorVariant: (variant: CursorVariant) => void;
  hoveredCardId: string | null;
  setHoveredCardId: (id: string | null) => void;
}

const CursorContext = createContext<CursorContextType>({
  cursorVariant: "default",
  setCursorVariant: () => { },
  hoveredCardId: null,
  setHoveredCardId: () => { },
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>("default");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (pathname !== prevPathname.current) {
      prevPathname.current = pathname;
      setHoveredCardId(null);
      setCursorVariant("default");
    }
  }, [pathname]);

  return (
    <CursorContext.Provider
      value={{ cursorVariant, setCursorVariant, hoveredCardId, setHoveredCardId }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}