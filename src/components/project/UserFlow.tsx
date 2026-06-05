// src/components/project/UserFlow.tsx - Exact Figma style
"use client";

import { motion } from "framer-motion";

export interface UserFlowStep {
    number: number;
    title: string;
    description: string;
}

interface UserFlowProps {
    steps: UserFlowStep[];
    title?: string;
}

export default function UserFlow({ steps, title = "User Flow" }: UserFlowProps) {
    return (
        <motion.div
            className="w-full flex flex-col"
            style={{
                backgroundColor: "var(--theme-bg-card)",
                borderRadius: "clamp(24px, 3vw, 32px)",
                padding: "clamp(20px, 3vw, 32px)",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-80px" }}
        >
            {/* Header */}
            <div className="mb-8">
                <h2
                    className="font-semibold mb-2"
                    style={{
                        fontSize: 28,
                        letterSpacing: "-0.02em",
                        color: "var(--theme-text)",
                    }}
                >
                    {title}
                </h2>
                <div
                    style={{
                        width: 60,
                        height: 3,
                        backgroundColor: "#2B7FFF",
                        borderRadius: 999,
                    }}
                />
            </div>

            {/* Steps List */}
            <div className="flex flex-col gap-6 mb-8">
                {steps.map((step) => (
                    <div key={step.number} className="flex items-start gap-4">
                        {/* Step Number */}
                        <div
                            className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                            style={{
                                backgroundColor: "var(--theme-text-muted)",
                            }}
                        >
                            <span
                                className="text-[14px] font-medium"
                                style={{ color: "white" }}
                            >
                                {step.number}
                            </span>
                        </div>

                        {/* Step Content */}
                        <div className="flex-1">
                            <h3
                                className="font-semibold mb-1"
                                style={{
                                    fontSize: 18,
                                    letterSpacing: "-0.01em",
                                    color: "var(--theme-text)",
                                }}
                            >
                                {step.title}
                            </h3>
                            <p
                                className="text-[14px] leading-relaxed"
                                style={{
                                    color: "var(--theme-text-muted)",
                                }}
                            >
                                {step.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Progress Indicators - Figma style */}
            <div className="flex items-center justify-between pt-4 border-t border-(--theme-border)">
                <div className="flex gap-2">
                    <span
                        className="text-[13px] font-medium"
                        style={{ color: "var(--theme-text-muted)" }}
                    >
                        step 1 of 3
                    </span>
                    <span
                        className="text-[13px] font-medium"
                        style={{ color: "var(--theme-text-muted)" }}
                    >
                        step 2 of 3
                    </span>
                    <span
                        className="text-[13px] font-medium"
                        style={{ color: "#2B7FFF" }}
                    >
                        step 3 of 3
                    </span>
                    <span
                        className="text-[13px] font-medium"
                        style={{ color: "var(--theme-text-muted)" }}
                    >
                        done
                    </span>
                </div>
            </div>
        </motion.div>
    );
}