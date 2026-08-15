"use client";

import { motion } from "framer-motion";
import { BookOpen, Code2, Coffee, Headphones, Pencil } from "lucide-react";

const nowData = {
    working: [
        { text: "SDE Intern @ Swiffy Labs", highlight: true },
        { text: "Building production AI Agents in Java", highlight: false },
        { text: "Designing MCP-based tool orchestration", highlight: false },
        { text: "Working on Kafka pipeline architecture", highlight: false },
    ],
    learning: [
        { text: "Kafka Internals & Stream Processing", highlight: true },
        { text: "Kubernetes Advanced Patterns", highlight: false },
        { text: "Distributed Systems Design", highlight: false },
        { text: "Reading: Designing Data-Intensive Applications", highlight: false },
    ],
    building: [
        { text: "AI Banking Product Prototypes", highlight: true },
        { text: "Exploring Multi-Agent Systems", highlight: false },
        { text: "Vector Database Experiments", highlight: false },
    ],
    listening: [
        { text: "Lex Fridman Podcast", highlight: false },
        { text: "Software Engineering Daily", highlight: false },
        { text: "Huberman Lab (for deep work)", highlight: false },
    ],
};

const cards = [
    { key: "working", label: "Working On", icon: Code2, color: "#D02020", textColor: "#fff" },
    { key: "learning", label: "Learning", icon: BookOpen, color: "#1040C0", textColor: "#fff" },
    { key: "building", label: "Building", icon: Pencil, color: "#F0C020", textColor: "#121212" },
    { key: "listening", label: "Listening To", icon: Headphones, color: "#121212", textColor: "#fff" },
];

export default function NowPage() {
    return (
        <main className="pt-24 pb-24 min-h-screen" style={{ background: "#F0F0F0" }}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16 border-b-4 border-black pb-8">
                    <p className="label-text mb-3" style={{ color: "#F0C020" }}>Derek Sivers Inspired</p>
                    <h1 className="display-heading text-5xl sm:text-6xl lg:text-7xl" style={{ color: "#121212" }}>
                        What I&apos;m Doing
                        <br />
                        <span style={{ color: "#D02020" }}>Right Now</span>
                    </h1>
                    <p className="mt-4 text-base font-medium" style={{ color: "#777" }}>
                        Updated July 2026 · This page changes every few weeks.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-2 border-black shadow-hard-lg mb-12">
                    {cards.map(({ key, label, icon: Icon, color, textColor }, i) => (
                        <motion.div
                            key={key}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="border-b-2 border-r-0 sm:border-r-2 last:border-r-0"
                            style={{ borderColor: "#121212" }}
                        >
                            {/* Card header */}
                            <div
                                className="flex items-center gap-3 px-6 py-4 border-b-2 border-black"
                                style={{ background: color }}
                            >
                                <Icon size={18} style={{ color: textColor }} />
                                <span className="label-text text-sm" style={{ color: textColor }}>
                                    {label}
                                </span>
                            </div>
                            {/* Card body */}
                            <div className="p-6 bg-white">
                                <ul className="space-y-3">
                                    {(nowData[key as keyof typeof nowData]).map((item, j) => (
                                        <li key={j} className="flex items-start gap-2">
                                            <span style={{ color, flexShrink: 0, marginTop: 2, fontWeight: 900 }}>
                                                {item.highlight ? "●" : "○"}
                                            </span>
                                            <span
                                                className="text-sm"
                                                style={{
                                                    color: "#333",
                                                    fontFamily: "Outfit, sans-serif",
                                                    fontWeight: item.highlight ? 700 : 500,
                                                }}
                                            >
                                                {item.text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Preparing for section commented out
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="border-2 border-black p-8 shadow-hard-lg"
                    style={{ background: "#D02020" }}
                >
                    <div className="flex items-center gap-3 mb-6">
                        <Coffee size={20} className="text-white" />
                        <p className="label-text text-white">Future Goals</p>
                    </div>
                    <h2 className="section-heading text-3xl text-white mb-4">Preparing For</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { goal: "Full-Time SWE Role", timeline: "2026 Grad" },
                            { goal: "CKA Certification", timeline: "Q3 2026" },
                            { goal: "Open Source Contrib", timeline: "Ongoing" },
                        ].map(({ goal, timeline }) => (
                            <div
                                key={goal}
                                className="border-2 border-white p-4"
                                style={{ background: "rgba(255,255,255,0.1)" }}
                            >
                                <p className="font-black text-white text-sm uppercase">{goal}</p>
                                <p className="text-xs text-white/70 mt-1 label-text">{timeline}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
                */}
            </div>
        </main>
    );
}
