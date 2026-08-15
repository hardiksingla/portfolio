"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const specializations = [
    "AI Systems & Agents",
    "Backend Engineering",
    "Cloud Infrastructure",
    "Full Stack Development",
];

export default function About() {
    return (
        <section
            className="section-divider py-16 lg:py-24"
            id="about"
            style={{ background: "#F0C020" }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Label */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 rounded-full border-2 border-black" style={{ background: "#D02020" }} />
                            <span className="label-text">About Me</span>
                        </div>

                        <h2 className="section-heading text-4xl sm:text-5xl lg:text-6xl mb-6 text-black">
                            CS Student.
                            <br />
                            Engineer.
                            <br />
                            <span style={{ color: "#1040C0" }}>Builder.</span>
                        </h2>

                        {/* Specializations */}
                        <div
                            className="border-2 border-black p-6 mb-6 shadow-hard-md"
                            style={{ background: "#fff" }}
                        >
                            <p className="label-text mb-4 text-black">Specializing In</p>
                            <div className="space-y-3">
                                {specializations.map((item) => (
                                    <div key={item} className="flex items-center gap-3">
                                        <CheckCircle2
                                            size={18}
                                            style={{ color: "#D02020", flexShrink: 0 }}
                                        />
                                        <span className="font-bold text-sm uppercase tracking-wide" style={{ color: "#121212" }}>
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div
                            className="border-l-4 border-black pl-4"
                            style={{ borderColor: "#1040C0" }}
                        >
                            <p className="label-text text-xs mb-1 text-black">Education</p>
                            <p className="font-black text-lg uppercase" style={{ color: "#121212" }}>
                                Computer Science
                            </p>
                            <p className="font-medium text-sm" style={{ color: "#444" }}>
                                VIT Vellore · B.Tech
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Story card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >
                        <div
                            className="border-4 border-black p-8 shadow-hard-lg relative"
                            style={{ background: "#121212" }}
                        >
                            {/* Corner decorations */}
                            <div
                                className="absolute top-4 right-4 w-3 h-3 rounded-full"
                                style={{ background: "#D02020" }}
                            />
                            <div
                                className="absolute top-4 right-10 w-3 h-3"
                                style={{ background: "#F0C020" }}
                            />
                            <div
                                className="absolute top-4 right-16 w-3 h-3 rounded-full"
                                style={{ background: "#1040C0" }}
                            />

                            <p className="label-text mb-4" style={{ color: "#F0C020" }}>
                                My Story
                            </p>

                            <p
                                className="text-base leading-relaxed mb-6"
                                style={{ color: "#E0E0E0", fontFamily: "Outfit, sans-serif", fontWeight: 500 }}
                            >
                                I enjoy building software that solves real-world problems. From
                                AI-powered agents capable of interacting with enterprise
                                knowledge bases to cloud-native backend systems serving
                                production users, I take products from{" "}
                                <span style={{ color: "#F0C020", fontWeight: 700 }}>
                                    idea to deployment
                                </span>
                                .
                            </p>

                            <p
                                className="text-base leading-relaxed mb-8"
                                style={{ color: "#E0E0E0", fontFamily: "Outfit, sans-serif", fontWeight: 500 }}
                            >
                                My journey has taken me from building full-stack MERN
                                applications to designing{" "}
                                <span style={{ color: "#1040C0" }} className="font-bold">
                                    production AI Agents
                                </span>{" "}
                                in Java with Spring Boot — shipping systems used by real
                                businesses.
                            </p>

                            {/* Quick facts */}
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { label: "Location", value: "Bangalore, India" },
                                    { label: "Status", value: "SDE Intern" },
                                    { label: "Focus", value: "AI + Backend" },
                                    { label: "Goal", value: "Full-Time 2026" },
                                ].map(({ label, value }) => (
                                    <div
                                        key={label}
                                        className="border border-white/10 p-3"
                                        style={{ background: "#1e1e1e" }}
                                    >
                                        <p className="label-text text-[10px]" style={{ color: "#888" }}>
                                            {label}
                                        </p>
                                        <p className="font-bold text-sm text-white">{value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
