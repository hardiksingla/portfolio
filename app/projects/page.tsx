"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ArrowRight } from "lucide-react";

const projects = [
    {
        name: "VideoBoard AI",
        tagline: "AI-Powered Video Organizer",
        description:
            "An intelligent video management platform that uses Gemini AI to auto-tag, organize, and surface videos from Gmail and cloud storage.",
        color: "#1040C0",
        textColor: "#fff",
        tech: ["Next.js", "Gemini", "Google Pub/Sub", "MCP", "Gmail API", "TypeScript"],
        github: "https://github.com/hardiksingla/videoboard-ai",
        demo: "#",
        architecture: [
            "User",
            "Next.js Dashboard",
            "MCP Server",
            "Gemini AI",
            "Google Pub/Sub",
            "Gmail API",
            "Video Store",
        ],
        problem:
            "Video files accumulate without structure — finding the right clip requires manual searching through hundreds of files.",
        solution:
            "Built an AI agent that automatically tags, categorizes and indexes videos using Gemini's vision capabilities. Push events via Pub/Sub keep the library up to date.",
        challenges: [
            "Streaming large video metadata through Pub/Sub without timeout issues",
            "Making Gemini reliably extract structured tags from unstructured video content",
            "MCP tool orchestration reducing latency to under 2s per analysis",
        ],
        lessons: "Pub/Sub architecture, Gemini multimodal APIs, MCP protocol design",
    },
    {
        name: "Behavioral Biometrics",
        tagline: "AI Cheating Detection System",
        description:
            "A browser extension + ML pipeline that analyzes mouse patterns, keystrokes, and tab behavior to detect and flag suspicious exam activity.",
        color: "#D02020",
        textColor: "#fff",
        tech: ["Python", "Flask", "Browser Extension", "ML", "Scikit-learn", "JavaScript"],
        github: "https://github.com/hardiksingla/behavioral-biometrics",
        demo: "#",
        architecture: [
            "Browser Extension",
            "Raw Behaviour Events",
            "Feature Extraction",
            "ML Model",
            "Suspicion Score",
            "Dashboard Alert",
        ],
        problem:
            "Online exams are trivially easy to cheat — traditional tools only detect copy-paste but miss behavioral anomalies.",
        solution:
            "Built a passive monitoring system that extracts 40+ behavioral features from raw browser events, then classifies sessions using a gradient-boosted ML model.",
        challenges: [
            "Collecting clean ground-truth behavioral data without privacy violations",
            "Reducing false positive rate below 5% for fair assessment",
            "Real-time feature extraction without degrading exam performance",
        ],
        lessons: "Feature engineering for behavioral data, ML model deployment, ethics of surveillance tech",
    },
    {
        name: "ProDev AI",
        tagline: "Desktop RAG App for Developers",
        description:
            "A desktop application that lets developers query their local documentation, codebases, and notes using Gemini AI with RAG-powered context retrieval.",
        color: "#F0C020",
        textColor: "#121212",
        tech: ["Python", "Gemini", "RAG", "Embedding Search", "Tkinter", "ChromaDB"],
        github: "https://github.com/hardiksingla/prodev-ai",
        demo: "#",
        architecture: [
            "User Query",
            "Desktop App",
            "Embedding Search",
            "ChromaDB",
            "Gemini LLM",
            "RAG Context",
            "Answer",
        ],
        problem:
            "Developers lose hours searching documentation — switching between browser tabs, Stack Overflow, and local notes breaks flow state.",
        solution:
            "Built a desktop RAG app that ingests local docs, creates embeddings with ChromaDB, and uses Gemini to answer questions with cited sources from your own knowledge base.",
        challenges: [
            "Chunking strategy for code files vs prose documentation",
            "Balancing retrieval precision with Gemini context window limits",
            "Real-time re-indexing when source files change",
        ],
        lessons: "RAG architecture, vector database design, embedding optimization",
    },
    {
        name: "Order Packing System",
        tagline: "Shopify Order Management Dashboard",
        description:
            "A real-time order packing dashboard integrated with Shopify that uses barcode scanning to validate, track, and process 100K+ orders.",
        color: "#121212",
        textColor: "#fff",
        tech: ["React", "Node.js", "MongoDB", "Shopify API", "WebSockets", "Barcode Scanner"],
        github: "https://github.com/hardiksingla/order-packing",
        demo: "#",
        architecture: [
            "Shopify",
            "Node.js Backend",
            "WebSocket",
            "Barcode Scanner",
            "Validation Engine",
            "Packing Dashboard",
            "MongoDB",
        ],
        problem:
            "Manual order packing led to 2-3% error rate on 100K+ orders — wrong items, wrong addresses, and costly returns.",
        solution:
            "Built a real-time barcode-scan validation system integrated with Shopify webhooks, reducing packing errors by 90% and cutting processing time by 40%.",
        challenges: [
            "Reliable WebSocket connections in warehouse environments with spotty WiFi",
            "Handling Shopify webhook deduplication for high-frequency order events",
            "Real-time inventory sync between Shopify and local MongoDB",
        ],
        lessons: "E-commerce API design, WebSocket reliability, warehouse ops tech",
    },
];

function ArchFlow({ steps, color }: { steps: string[]; color: string }) {
    return (
        <div className="flex flex-col items-start gap-1">
            {steps.map((step, i) => (
                <div key={step} className="flex flex-col items-start">
                    <div
                        className="px-3 py-1 text-xs font-bold uppercase border border-white/20"
                        style={{ background: color === "#F0C020" ? "#D02020" : color, color: "#fff", fontFamily: "Outfit, sans-serif" }}
                    >
                        {step}
                    </div>
                    {i < steps.length - 1 && (
                        <div className="ml-4 text-white/40 text-xs">↓</div>
                    )}
                </div>
            ))}
        </div>
    );
}

function ProjectModal({
    project,
    onClose,
}: {
    project: (typeof projects)[0];
    onClose: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(18,18,18,0.9)" }}
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full max-w-3xl max-h-[85vh] overflow-y-auto border-4 border-black shadow-hard-lg"
                style={{ background: "#F0F0F0" }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div
                    className="flex items-start justify-between p-6 border-b-4 border-black"
                    style={{ background: project.color }}
                >
                    <div>
                        <p className="label-text text-xs mb-1" style={{ color: project.textColor, opacity: 0.7 }}>
                            Project
                        </p>
                        <h3 className="section-heading text-2xl sm:text-3xl" style={{ color: project.textColor }}>
                            {project.name}
                        </h3>
                        <p className="font-bold text-sm mt-1" style={{ color: project.textColor, opacity: 0.8 }}>
                            {project.tagline}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="border-2 p-1.5"
                        style={{ borderColor: project.textColor, color: project.textColor, background: "transparent" }}
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                            <span
                                key={t}
                                className="px-2 py-1 border-2 border-black text-xs font-bold uppercase shadow-hard-sm"
                                style={{ background: "#fff" }}
                            >
                                {t}
                            </span>
                        ))}
                    </div>

                    {/* Problem + Architecture */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="label-text text-xs mb-3" style={{ color: "#D02020" }}>Problem</p>
                            <p className="text-sm leading-relaxed" style={{ color: "#333", fontFamily: "Outfit, sans-serif" }}>
                                {project.problem}
                            </p>
                            <p className="label-text text-xs mt-4 mb-2" style={{ color: "#1040C0" }}>Solution</p>
                            <p className="text-sm leading-relaxed" style={{ color: "#333", fontFamily: "Outfit, sans-serif" }}>
                                {project.solution}
                            </p>
                        </div>
                        <div
                            className="border-2 border-black p-4"
                            style={{ background: "#121212" }}
                        >
                            <p className="label-text text-xs mb-3" style={{ color: "#F0C020" }}>Architecture</p>
                            <ArchFlow steps={project.architecture} color={project.color} />
                        </div>
                    </div>

                    {/* Challenges */}
                    <div>
                        <p className="label-text text-xs mb-3" style={{ color: "#D02020" }}>Engineering Challenges</p>
                        <ul className="space-y-2">
                            {project.challenges.map((c, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                    <span className="font-black mt-0.5" style={{ color: "#D02020" }}>→</span>
                                    <span style={{ color: "#333", fontFamily: "Outfit, sans-serif" }}>{c}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Lessons */}
                    <div
                        className="border-2 border-black p-4"
                        style={{ background: "#F0C020" }}
                    >
                        <p className="label-text text-xs mb-2 text-black">Lessons Learned</p>
                        <p className="text-sm font-medium text-black">{project.lessons}</p>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-bauhaus btn-red text-sm"
                        >
                            <ExternalLink size={14} /> GitHub
                        </a>
                        <a
                            href={project.demo}
                            className="btn-bauhaus btn-white text-sm"
                        >
                            <ExternalLink size={14} /> Live Demo
                        </a>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function ProjectsPage() {
    const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);

    return (
        <>
            <main className="pt-24 pb-24 min-h-screen" style={{ background: "#F0F0F0" }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-16 border-b-4 border-black pb-8">
                        <p className="label-text mb-3" style={{ color: "#1040C0" }}>Portfolio</p>
                        <h1 className="display-heading text-5xl sm:text-6xl lg:text-7xl" style={{ color: "#121212" }}>
                            Featured Projects
                        </h1>
                        <p className="mt-4 text-lg font-medium max-w-2xl" style={{ color: "#555" }}>
                            Production-grade projects with real architecture, real challenges, and real results.
                        </p>
                    </div>

                    {/* Projects grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.map((project, i) => (
                            <motion.div
                                key={project.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                className="card-bauhaus cursor-pointer group"
                                onClick={() => setSelected(project)}
                            >
                                {/* Card color header */}
                                <div
                                    className="relative p-6 border-b-2 border-black"
                                    style={{ background: project.color }}
                                >
                                    {/* Corner decoration */}
                                    <div
                                        className="absolute top-4 right-4 w-6 h-6 border-2"
                                        style={{ borderColor: project.textColor, opacity: 0.4, transform: "rotate(45deg)" }}
                                    />
                                    <p
                                        className="label-text text-xs mb-2"
                                        style={{ color: project.textColor, opacity: 0.7 }}
                                    >
                                        Project {String(i + 1).padStart(2, "0")}
                                    </p>
                                    <h3
                                        className="font-black text-2xl uppercase"
                                        style={{ color: project.textColor }}
                                    >
                                        {project.name}
                                    </h3>
                                    <p className="font-medium text-sm mt-1" style={{ color: project.textColor, opacity: 0.85 }}>
                                        {project.tagline}
                                    </p>
                                </div>

                                {/* Card body */}
                                <div className="p-6 bg-white">
                                    <p
                                        className="text-sm leading-relaxed mb-4"
                                        style={{ color: "#555", fontFamily: "Outfit, sans-serif" }}
                                    >
                                        {project.description}
                                    </p>

                                    {/* Arch flow (mini) */}
                                    <div className="flex flex-wrap items-center gap-1 mb-4 text-xs font-bold uppercase" style={{ color: "#888" }}>
                                        {project.architecture.slice(0, 4).map((step, idx, arr) => (
                                            <span key={step} className="flex items-center gap-1">
                                                <span className="px-1.5 py-0.5 border border-[#ddd]" style={{ color: "#444" }}>{step}</span>
                                                {idx < arr.length - 1 && <ArrowRight size={10} />}
                                            </span>
                                        ))}
                                        {project.architecture.length > 4 && <span style={{ color: "#aaa" }}>···</span>}
                                    </div>

                                    {/* Tech pills */}
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {project.tech.slice(0, 4).map((t) => (
                                            <span
                                                key={t}
                                                className="text-xs px-2 py-0.5 border border-black font-bold uppercase"
                                                style={{ background: "#F0F0F0" }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    <button
                                        className="flex items-center gap-1 label-text text-xs transition-all duration-200 group-hover:gap-2"
                                        style={{ color: project.color === "#F0C020" ? "#D02020" : project.color }}
                                    >
                                        Full Case Study <ArrowRight size={12} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>

            <AnimatePresence>
                {selected && (
                    <ProjectModal project={selected} onClose={() => setSelected(null)} />
                )}
            </AnimatePresence>
        </>
    );
}
