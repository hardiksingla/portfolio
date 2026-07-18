"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Download, ArrowRight, Terminal, Briefcase, FolderGit2, Award, Code2 } from "lucide-react";

const terminalLines = [
    "$ whoami",
    "→ Hardik Singla — AI Engineer",
    "$ cat current_role.txt",
    "→ SDE Intern @ Swiffy Labs",
    "$ ls skills/",
    "→ Java  SpringBoot  React  AWS",
    "→ AI-Agents  MCP  RAG  Docker",
    "$ cat motto.txt",
    "→ Build. Deploy. Iterate. Repeat.",
];

const stats = [
    { icon: Briefcase, value: "3", label: "Internships", color: "#D02020" },
    { icon: FolderGit2, value: "4+", label: "Major Projects", color: "#1040C0" },
    { icon: Award, value: "AWS", label: "Certified", color: "#F0C020", textColor: "#121212" },
    { icon: Code2, value: "10+", label: "Technologies", color: "#121212" },
];

export default function Hero() {
    const [displayedLines, setDisplayedLines] = useState<string[]>([]);
    const [currentLine, setCurrentLine] = useState(0);
    const [currentChar, setCurrentChar] = useState(0);
    const [isTyping, setIsTyping] = useState(true);

    useEffect(() => {
        if (currentLine >= terminalLines.length) {
            setIsTyping(false);
            return;
        }

        const line = terminalLines[currentLine];
        if (currentChar < line.length) {
            const timeout = setTimeout(() => {
                setCurrentChar((c) => c + 1);
            }, currentLine === 0 ? 80 : 40);
            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(() => {
                setDisplayedLines((prev) => [...prev, line]);
                setCurrentLine((l) => l + 1);
                setCurrentChar(0);
            }, line.startsWith("→") ? 200 : 400);
            return () => clearTimeout(timeout);
        }
    }, [currentLine, currentChar]);

    const partialLine = currentLine < terminalLines.length
        ? terminalLines[currentLine].slice(0, currentChar)
        : "";

    return (
        <section
            className="min-h-screen pt-20 lg:pt-24 pattern-dots"
            style={{ background: "#F0F0F0" }}
            id="hero"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[calc(100vh-80px)]">

                    {/* Left: Text Content */}
                    <div className="flex flex-col justify-center py-16 lg:py-24 lg:pr-12">

                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="flex items-center gap-2 mb-8"
                        >
                            <div
                                className="flex items-center gap-2 border-2 border-black px-3 py-1 shadow-hard-sm"
                                style={{ background: "#fff" }}
                            >
                                <span
                                    className="w-2 h-2 rounded-full animate-pulse"
                                    style={{ background: "#D02020" }}
                                />
                                <span className="label-text text-xs">Available for Hire · 2026</span>
                            </div>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="display-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-4"
                        >
                            Hi, I&apos;m{" "}
                            <span
                                className="relative inline-block"
                                style={{ color: "#D02020" }}
                            >
                                Hardik
                                <span
                                    className="absolute -bottom-1 left-0 right-0 h-1"
                                    style={{ background: "#F0C020" }}
                                />
                            </span>
                            {" "}Singla.
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.25 }}
                            className="text-xl sm:text-2xl font-bold uppercase tracking-tight mb-3"
                        >
                            I build{" "}
                            <span style={{ color: "#1040C0" }}>AI Agents</span>,{" "}
                            <span style={{ color: "#D02020" }}>Backend Systems</span> &amp;{" "}
                            <span style={{ color: "#121212", borderBottom: "3px solid #F0C020" }}>
                                Cloud Infrastructure
                            </span>.
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.35 }}
                            className="text-base sm:text-lg leading-relaxed mb-10 max-w-xl"
                            style={{ color: "#444", fontWeight: 500 }}
                        >
                            Currently{" "}
                            <strong style={{ color: "#121212" }}>SDE Intern @ Swiffy Labs</strong>{" "}
                            — building production-grade AI systems in Java.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.45 }}
                            className="flex flex-wrap gap-4 mb-12"
                        >
                            <Link href="/projects" className="btn-bauhaus btn-red">
                                View Projects <ArrowRight size={16} />
                            </Link>
                            <Link href="/resume" className="btn-bauhaus btn-white">
                                <Download size={16} /> Download Resume
                            </Link>
                            <Link href="/contact" className="btn-bauhaus btn-yellow">
                                Contact Me
                            </Link>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.55 }}
                            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
                        >
                            {stats.map(({ icon: Icon, value, label, color, textColor }) => (
                                <div
                                    key={label}
                                    className="flex flex-col items-center justify-center p-3 border-2 border-black text-center shadow-hard-sm"
                                    style={{ background: color, color: textColor || "#fff" }}
                                >
                                    <Icon size={18} className="mb-1 opacity-80" />
                                    <span className="font-black text-xl leading-none">{value}</span>
                                    <span className="label-text text-[10px] mt-0.5 opacity-90">{label}</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right: Blue panel with terminal */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative flex flex-col justify-center items-center py-12 lg:py-0 border-l-0 lg:border-l-4 border-black"
                        style={{ background: "#1040C0" }}
                    >
                        {/* Big decorative shapes */}
                        <div
                            className="absolute top-8 right-8 w-24 h-24 rounded-full opacity-20"
                            style={{ border: "4px solid #fff" }}
                        />
                        <div
                            className="absolute bottom-12 left-8 w-16 h-16 opacity-20"
                            style={{ background: "#F0C020", transform: "rotate(45deg)" }}
                        />
                        <div
                            className="absolute top-1/2 right-6 w-8 h-8 opacity-15"
                            style={{ background: "#D02020" }}
                        />

                        {/* Terminal Card */}
                        <div className="w-full max-w-sm mx-8 shadow-hard-lg-white">
                            {/* Terminal header */}
                            <div
                                className="flex items-center gap-2 px-4 py-3 border-b-2"
                                style={{ background: "#121212", borderColor: "#333" }}
                            >
                                <div className="w-3 h-3 rounded-full" style={{ background: "#D02020" }} />
                                <div className="w-3 h-3 rounded-full" style={{ background: "#F0C020" }} />
                                <div className="w-3 h-3 rounded-full" style={{ background: "#22c55e" }} />
                                <div className="flex items-center gap-1 ml-2">
                                    <Terminal size={12} className="text-gray-500" />
                                    <span className="text-xs text-gray-500 font-mono">hardik@portfolio ~ </span>
                                </div>
                            </div>
                            {/* Terminal body */}
                            <div
                                className="p-4 min-h-[280px] font-mono text-sm"
                                style={{ background: "#1a1a1a", color: "#e0e0e0" }}
                            >
                                {displayedLines.map((line, i) => (
                                    <div key={i} className="mb-1">
                                        {line.startsWith("$") ? (
                                            <span style={{ color: "#F0C020" }}>{line}</span>
                                        ) : (
                                            <span style={{ color: "#4ade80" }}>{line}</span>
                                        )}
                                    </div>
                                ))}
                                {currentLine < terminalLines.length && (
                                    <div className="mb-1">
                                        {partialLine.startsWith("$") ? (
                                            <span style={{ color: "#F0C020" }}>{partialLine}</span>
                                        ) : (
                                            <span style={{ color: "#4ade80" }}>{partialLine}</span>
                                        )}
                                        {isTyping && <span className="terminal-cursor" />}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Stack label */}
                        <div className="mt-6 mx-8 w-full max-w-sm">
                            <div
                                className="border-2 border-white px-4 py-3"
                                style={{ background: "rgba(255,255,255,0.1)" }}
                            >
                                <p className="label-text text-white text-xs mb-2">Core Stack</p>
                                <div className="flex flex-wrap gap-2">
                                    {["Java", "Spring Boot", "React", "AWS", "AI Agents", "MCP", "Docker", "Kubernetes"].map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs font-bold px-2 py-1 border border-white"
                                            style={{ color: "#F0C020", fontFamily: "Outfit, sans-serif" }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom border */}
            <div className="border-t-4 border-black" />
        </section>
    );
}
