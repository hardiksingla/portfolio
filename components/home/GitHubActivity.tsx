"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitFork } from "lucide-react";

const pinnedRepos = [
    {
        name: "portfolio",
        description: "Personal portfolio website built with Next.js 16, Tailwind v4, and Framer Motion — Bauhaus-inspired design.",
        lang: "TypeScript",
        langColor: "#3178c6",
        topics: ["Next.js", "Tailwind", "Framer Motion"],
        href: "https://github.com/hardiksingla/portfolio",
    },
    {
        name: "EmailAgent",
        description: "AI-powered email agent that reads, classifies, and responds to emails using an LLM-backed pipeline.",
        lang: "JavaScript",
        langColor: "#f1e05a",
        topics: ["AI Agent", "LLM", "Automation"],
        href: "https://github.com/hardiksingla/EmailAgent",
    },
    {
        name: "behavioral-biometrics",
        description: "Browser extension + ML pipeline for detecting suspicious exam behavior",
        lang: "Python",
        langColor: "#3572a5",
        topics: ["Python", "ML", "Browser Extension"],
        href: "https://github.com/hardiksingla/behavioral-biometrics",
    },
    {
        name: "task-board",
        description: "A minimal Kanban-style task board built in TypeScript with drag-and-drop support.",
        lang: "TypeScript",
        langColor: "#3178c6",
        topics: ["TypeScript", "Kanban", "UI"],
        href: "https://github.com/hardiksingla/task-board",
    },
];

const langStats = [
    { lang: "Java", pct: 32, color: "#D02020" },
    { lang: "TypeScript", pct: 28, color: "#1040C0" },
    { lang: "Python", pct: 22, color: "#F0C020" },
    { lang: "JavaScript", pct: 12, color: "#121212" },
    { lang: "Other", pct: 6, color: "#888" },
];

export default function GitHubActivity() {
    return (
        <section
            className="section-divider py-16 lg:py-24"
            style={{ background: "#121212" }}
            id="github"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-12 border-b-4 pb-6" style={{ borderColor: "#333" }}>
                    <div>
                        <p className="label-text mb-2" style={{ color: "#F0C020" }}>Open Source</p>
                        <h2 className="section-heading text-4xl sm:text-5xl text-white">
                            GitHub Activity
                        </h2>
                    </div>
                    <a
                        href="https://github.com/hardiksingla"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-bauhaus border-white text-white hidden sm:flex"
                        style={{ borderColor: "#fff", background: "transparent", boxShadow: "4px 4px 0px 0px #fff" }}
                    >
                        <ExternalLink size={16} /> View Profile
                    </a>
                </div>

                {/* Pinned Repos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {pinnedRepos.map((repo, i) => (
                        <motion.a
                            key={repo.name}
                            href={repo.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="group relative p-5 border-2 transition-all duration-200 hover:-translate-y-1 cursor-pointer block"
                            style={{
                                background: "#1a1a1a",
                                borderColor: "#333",
                                textDecoration: "none",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.borderColor = "#F0C020";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.borderColor = "#333";
                            }}
                        >
                            {/* Top */}
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <ExternalLink size={16} style={{ color: "#F0C020" }} />
                                    <span className="font-bold text-sm text-white">{repo.name}</span>
                                </div>
                                <ExternalLink size={14} style={{ color: "#555" }} />
                            </div>

                            {/* Description */}
                            <p className="text-sm leading-relaxed mb-4" style={{ color: "#888", fontFamily: "Outfit, sans-serif" }}>
                                {repo.description}
                            </p>

                            {/* Topics */}
                            <div className="flex flex-wrap gap-1 mb-4">
                                {repo.topics.map((t) => (
                                    <span
                                        key={t}
                                        className="text-xs px-2 py-0.5 border border-white/10 font-bold uppercase"
                                        style={{ color: "#F0C020", fontFamily: "Outfit, sans-serif" }}
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1">
                                    <span
                                        className="w-2.5 h-2.5 rounded-full"
                                        style={{ background: repo.langColor }}
                                    />
                                    <span className="text-xs" style={{ color: "#888" }}>
                                        {repo.lang}
                                    </span>
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>

                {/* Language Stats */}
                <div
                    className="border-2 p-6"
                    style={{ background: "#1a1a1a", borderColor: "#333" }}
                >
                    <p className="label-text mb-4" style={{ color: "#F0C020" }}>Most Used Languages</p>

                    {/* Bar */}
                    <div className="flex h-4 border-2 border-black overflow-hidden mb-4">
                        {langStats.map(({ lang, pct, color }) => (
                            <motion.div
                                key={lang}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${pct}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                style={{ background: color, height: "100%" }}
                                title={`${lang}: ${pct}%`}
                            />
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="flex flex-wrap gap-4">
                        {langStats.map(({ lang, pct, color }) => (
                            <div key={lang} className="flex items-center gap-1.5">
                                <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                                <span className="text-xs font-medium" style={{ color: "#888" }}>
                                    {lang} <span className="font-bold text-white">{pct}%</span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
