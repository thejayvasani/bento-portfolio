"use client";

import { type ReactNode } from "react";
import { CursorProvider, useCursor } from "@/context/CursorContext";
import CustomCursor from "@/components/ui/CustomCursor";

function CursorLayer() {
  const { cursorVariant } = useCursor();
  return <CustomCursor variant={cursorVariant} />;
}

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <CursorProvider>
      <CursorLayer />
      {children}
    </CursorProvider>
  );
}
