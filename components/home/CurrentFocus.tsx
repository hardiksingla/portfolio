"use client";

import { motion } from "framer-motion";

const focusData = {
    Building: {
        color: "#D02020",
        textColor: "#fff",
        shape: "circle",
        items: [
            "Production AI Agents",
            "Spring Boot Microservices",
            "Kafka Pipelines",
            "Kubernetes Deployments",
            "MCP Servers",
            "RAG Systems",
        ],
    },
    Learning: {
        color: "#1040C0",
        textColor: "#fff",
        shape: "square",
        items: [
            "Distributed Systems",
            "Agentic AI Patterns",
            "System Design",
            "Event-Driven Architecture",
            "Kafka Internals",
        ],
    },
    Exploring: {
        color: "#F0C020",
        textColor: "#121212",
        shape: "triangle",
        items: [
            "AI for FinTech",
            "Multi-Agent Systems",
            "Vector Databases",
            "LLM Fine-tuning",
        ],
    },
};

export default function CurrentFocus() {
    return (
        <section
            className="section-divider py-16 lg:py-24 pattern-dots"
            id="focus"
            style={{ background: "#fff" }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-end justify-between mb-12 border-b-4 border-black pb-6">
                    <div>
                        <p className="label-text mb-2" style={{ color: "#D02020" }}>Right Now</p>
                        <h2 className="section-heading text-4xl sm:text-5xl" style={{ color: "#121212" }}>
                            Current Focus
                        </h2>
                    </div>
                    <div className="flex items-center gap-2 hidden sm:flex">
                        <div className="w-4 h-4 rounded-full" style={{ background: "#D02020" }} />
                        <div className="w-4 h-4" style={{ background: "#1040C0" }} />
                        <div
                            className="w-0 h-0"
                            style={{
                                borderLeft: "8px solid transparent",
                                borderRight: "8px solid transparent",
                                borderBottom: "14px solid #F0C020",
                            }}
                        />
                    </div>
                </div>

                {/* 3 columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-black shadow-hard-lg">
                    {Object.entries(focusData).map(([category, { color, textColor, items }], idx) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            className="relative p-8 border-r-0 md:border-r-2 last:border-r-0"
                            style={{
                                background: color,
                                color: textColor,
                                borderColor: "#121212",
                                borderBottom: idx < 2 ? "2px solid #121212" : "0",
                            }}
                        >
                            {/* Category + number */}
                            <div className="flex items-center justify-between mb-6">
                                <span className="label-text text-sm" style={{ color: textColor }}>
                                    {category}
                                </span>
                                <span
                                    className="font-black text-5xl opacity-20"
                                    style={{ color: textColor, lineHeight: 1 }}
                                >
                                    0{idx + 1}
                                </span>
                            </div>

                            {/* Items */}
                            <ul className="space-y-3">
                                {items.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-3"
                                    >
                                        <span
                                            className="w-1.5 h-1.5 flex-shrink-0"
                                            style={{ background: textColor, opacity: 0.7 }}
                                        />
                                        <span
                                            className="font-medium text-sm leading-snug"
                                            style={{ color: textColor, fontFamily: "Outfit, sans-serif" }}
                                        >
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Tech Timeline strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-12 border-2 border-black p-6 shadow-hard-md"
                    style={{ background: "#121212" }}
                >
                    <p className="label-text text-center mb-6" style={{ color: "#F0C020" }}>
                        Tech Growth Timeline
                    </p>
                    <div className="flex items-start justify-between overflow-x-auto gap-4 pb-2">
                        {[
                            { year: "2023", techs: ["React", "Node", "MongoDB"], color: "#D02020" },
                            { year: "2024", techs: ["Django", "AWS", "Docker"], color: "#1040C0" },
                            { year: "2025", techs: ["Spring Boot", "Java", "Microservices"], color: "#F0C020" },
                            { year: "2026", techs: ["AI Agents", "MCP", "Kafka", "Kubernetes"], color: "#D02020" },
                        ].map(({ year, techs, color }, i, arr) => (
                            <div key={year} className="flex items-start gap-4 flex-shrink-0">
                                <div className="flex flex-col items-center">
                                    <div
                                        className="w-10 h-10 border-2 flex items-center justify-center font-black text-xs"
                                        style={{ background: color, color: color === "#F0C020" ? "#121212" : "#fff", borderColor: color }}
                                    >
                                        {year.slice(2)}
                                    </div>
                                    {i < arr.length - 1 && (
                                        <div className="flex-1 mt-2 text-center">
                                            <span style={{ color: "#444" }}>↓</span>
                                        </div>
                                    )}
                                </div>
                                <div className="min-w-[100px]">
                                    <p className="font-black text-sm mb-2" style={{ color }}>
                                        {year}
                                    </p>
                                    {techs.map((t) => (
                                        <p key={t} className="text-xs mb-1" style={{ color: "#aaa", fontFamily: "Outfit, sans-serif" }}>
                                            {t}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
