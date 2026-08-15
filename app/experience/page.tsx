"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Calendar, MapPin } from "lucide-react";

const experiences = [
    {
        year: "2026",
        company: "Swiffy Labs",
        role: "Software Development Engineer Intern",
        duration: "June 2026 – Present",
        location: "Remote",
        color: "#D02020",
        textColor: "#fff",
        shortDesc: "Building production-grade AI Agents in Java",
        tags: ["Java", "Spring Boot", "MCP", "AI Agents", "Knowledge Base"],
        problems: [
            "Needed to build enterprise-grade AI agents that interact with structured knowledge bases",
            "Designing agentic workflows that can reason, plan, and call tools autonomously",
        ],
        solutions: [
            "Implemented MCP (Model Context Protocol) server in Java for agent–tool orchestration",
            "Built Knowledge Base connectors enabling semantic search and context injection",
            "Designed production Spring Boot microservices with observability and retry logic",
        ],
        architecture: "User → AI Agent → MCP Server → Knowledge Base → LLM → Response",
        challenges: "Ensuring deterministic tool calling in non‑deterministic LLM environments",
        learnings: "Production AI reliability, Java concurrency patterns, agentic system design",
    },
    {
        year: "2025",
        company: "Sooru.ai",
        role: "Software Engineer Intern",
        duration: "Jan 2025 – May 2025",
        location: "Remote",
        color: "#1040C0",
        textColor: "#fff",
        shortDesc: "AI-powered floor plan generation & AWS migration",
        tags: ["AWS", "React", "Django", "CI/CD", "AI", "Floor Plans"],
        problems: [
            "Manual floor plan creation was time-consuming for architects",
            "Infrastructure lacked scalability for growing user load",
        ],
        solutions: [
            "Integrated Gemini AI to auto-generate floor plans from natural language prompts",
            "Migrated entire application stack to AWS (EC2, S3, CloudFront)",
            "Built CI/CD pipeline with GitHub Actions reducing deploy time by 70%",
        ],
        architecture: "React Frontend → Django API → AWS EC2 → Gemini AI → S3 Storage",
        challenges: "Coordinating real-time AI generation with interactive canvas rendering",
        learnings: "Cloud migration strategies, AI integration patterns, CI/CD best practices",
    },
    {
        year: "2023",
        company: "THRD",
        role: "Full Stack Developer Intern",
        duration: "May 2023 – Aug 2023",
        location: "Remote",
        color: "#F0C020",
        textColor: "#121212",
        shortDesc: "1M+ views landing page, Shopify integration & MERN platform",
        tags: ["React", "Node.js", "MongoDB", "Shopify", "MERN"],
        problems: [
            "Needed a high-performance landing page to capture leads at scale",
            "Order management was manual and error-prone across 100K+ orders",
        ],
        solutions: [
            "Built React landing page that generated 1M+ views and 100K+ qualified leads",
            "Implemented OTP-based authentication for secure customer login",
            "Developed Shopify-integrated order packing system with barcode scanning",
        ],
        architecture: "React → Node.js API → MongoDB → Shopify Admin API → Dashboard",
        challenges: "Handling high traffic spikes and ensuring consistent Shopify data sync",
        learnings: "Performance optimization, API integration at scale, e-commerce architecture",
    },
];

function ExperienceModal({
    exp,
    onClose,
}: {
    exp: (typeof experiences)[0];
    onClose: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(18,18,18,0.85)" }}
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full max-w-2xl max-h-[85vh] overflow-y-auto border-4 border-black shadow-hard-lg"
                style={{ background: "#F0F0F0" }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal header */}
                <div
                    className="flex items-start justify-between p-6 border-b-4 border-black"
                    style={{ background: exp.color }}
                >
                    <div>
                        <p className="label-text text-xs mb-1" style={{ color: exp.textColor, opacity: 0.7 }}>
                            Experience
                        </p>
                        <h3
                            className="section-heading text-2xl sm:text-3xl"
                            style={{ color: exp.textColor }}
                        >
                            {exp.company}
                        </h3>
                        <p className="font-bold text-sm mt-1" style={{ color: exp.textColor, opacity: 0.85 }}>
                            {exp.role}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1">
                                <Calendar size={12} style={{ color: exp.textColor, opacity: 0.7 }} />
                                <span className="text-xs font-medium" style={{ color: exp.textColor, opacity: 0.7 }}>
                                    {exp.duration}
                                </span>
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin size={12} style={{ color: exp.textColor, opacity: 0.7 }} />
                                <span className="text-xs font-medium" style={{ color: exp.textColor, opacity: 0.7 }}>
                                    {exp.location}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="border-2 p-1.5 transition-all duration-200 hover:bg-black hover:text-white"
                        style={{ borderColor: exp.textColor, color: exp.textColor, background: "transparent" }}
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Modal body */}
                <div className="p-6 space-y-6">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-1 border-2 border-black text-xs font-bold uppercase shadow-hard-sm"
                                style={{ background: "#fff" }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Problems */}
                    <div>
                        <p className="label-text text-xs mb-3" style={{ color: "#D02020" }}>Problems Solved</p>
                        <ul className="space-y-2">
                            {exp.problems.map((p, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#121212" }}>
                                    <span className="font-black mt-0.5" style={{ color: "#D02020" }}>→</span>
                                    <span style={{ fontFamily: "Outfit, sans-serif" }}>{p}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Solutions */}
                    <div>
                        <p className="label-text text-xs mb-3" style={{ color: "#1040C0" }}>What I Built</p>
                        <ul className="space-y-2">
                            {exp.solutions.map((s, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#121212" }}>
                                    <span className="font-black mt-0.5" style={{ color: "#1040C0" }}>✓</span>
                                    <span style={{ fontFamily: "Outfit, sans-serif" }}>{s}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Architecture */}
                    <div
                        className="border-2 border-black p-4"
                        style={{ background: "#121212" }}
                    >
                        <p className="label-text text-xs mb-2" style={{ color: "#F0C020" }}>Architecture</p>
                        <p className="text-sm font-mono" style={{ color: "#E0E0E0" }}>
                            {exp.architecture}
                        </p>
                    </div>

                    {/* Challenges + Learnings */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="border-2 border-black p-4" style={{ background: "#D02020" }}>
                            <p className="label-text text-xs mb-2 text-white">Key Challenge</p>
                            <p className="text-sm text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
                                {exp.challenges}
                            </p>
                        </div>
                        <div className="border-2 border-black p-4" style={{ background: "#F0C020" }}>
                            <p className="label-text text-xs mb-2 text-black">Learnings</p>
                            <p className="text-sm text-black" style={{ fontFamily: "Outfit, sans-serif" }}>
                                {exp.learnings}
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function ExperiencePage() {
    const [selected, setSelected] = useState<(typeof experiences)[0] | null>(null);

    return (
        <>
            <main className="pt-24 pb-24 min-h-screen" style={{ background: "#F0F0F0" }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-16 border-b-4 border-black pb-8">
                        <p className="label-text mb-3" style={{ color: "#D02020" }}>Career</p>
                        <h1 className="display-heading text-5xl sm:text-6xl lg:text-7xl" style={{ color: "#121212" }}>
                            Experience
                        </h1>
                        <p className="mt-4 text-lg font-medium max-w-2xl" style={{ color: "#555" }}>
                            3 internships across AI, full-stack, and cloud engineering — each one building toward engineering excellence.
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="relative">
                        {/* Vertical line (desktop) */}
                        <div
                            className="hidden lg:block absolute left-1/2 -translate-x-1/2 w-1 top-0 bottom-0"
                            style={{ background: "#121212" }}
                        />

                        <div className="space-y-12 lg:space-y-0">
                            {experiences.map((exp, i) => (
                                <div key={exp.company} className="relative">
                                    {/* Year marker */}
                                    <div className="flex lg:justify-center mb-4 lg:mb-8">
                                        <div
                                            className="border-4 border-black px-4 py-2 font-black text-xl shadow-hard-md z-10"
                                            style={{ background: "#F0C020", color: "#121212" }}
                                        >
                                            {exp.year}
                                        </div>
                                    </div>

                                    {/* Card — alternating sides on desktop */}
                                    <div
                                        className={`flex ${i % 2 === 0
                                                ? "lg:justify-start lg:pr-[55%]"
                                                : "lg:justify-end lg:pl-[55%]"
                                            }`}
                                    >
                                        <motion.div
                                            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5 }}
                                            className="w-full max-w-lg cursor-pointer card-bauhaus group"
                                            onClick={() => setSelected(exp)}
                                        >
                                            {/* Card top */}
                                            <div
                                                className="px-6 pt-6 pb-4 border-b-2 border-black"
                                                style={{ background: exp.color }}
                                            >
                                                <p
                                                    className="label-text text-xs mb-1"
                                                    style={{ color: exp.textColor, opacity: 0.7 }}
                                                >
                                                    {exp.duration}
                                                </p>
                                                <h3
                                                    className="font-black text-xl uppercase"
                                                    style={{ color: exp.textColor }}
                                                >
                                                    {exp.company}
                                                </h3>
                                                <p
                                                    className="font-bold text-sm"
                                                    style={{ color: exp.textColor, opacity: 0.85 }}
                                                >
                                                    {exp.role}
                                                </p>
                                            </div>

                                            {/* Card body */}
                                            <div className="p-6 bg-white">
                                                <p
                                                    className="text-sm mb-4 leading-relaxed"
                                                    style={{ color: "#555", fontFamily: "Outfit, sans-serif" }}
                                                >
                                                    {exp.shortDesc}
                                                </p>
                                                <div className="flex flex-wrap gap-1.5 mb-4">
                                                    {exp.tags.slice(0, 4).map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="text-xs px-2 py-0.5 border border-black font-bold uppercase"
                                                            style={{ background: "#F0F0F0" }}
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                                <button
                                                    className="flex items-center gap-1 label-text text-xs transition-colors duration-200"
                                                    style={{ color: exp.color }}
                                                >
                                                    View Details <ExternalLink size={12} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Dot on center line (desktop) */}
                                    <div
                                        className="hidden lg:block absolute left-1/2 -translate-x-1/2 w-5 h-5 border-4 border-black"
                                        style={{ background: exp.color, top: "50%", transform: "translate(-50%, -50%)" }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Modal */}
            <AnimatePresence>
                {selected && (
                    <ExperienceModal exp={selected} onClose={() => setSelected(null)} />
                )}
            </AnimatePresence>
        </>
    );
}
