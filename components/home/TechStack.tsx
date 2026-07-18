"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const techCategories = [
    {
        name: "Languages",
        color: "#D02020",
        textColor: "#fff",
        techs: ["Java", "Python", "JavaScript", "TypeScript", "C++"],
    },
    {
        name: "Backend",
        color: "#1040C0",
        textColor: "#fff",
        techs: ["Spring Boot", "Node.js", "Express", "Django", "REST APIs", "GraphQL", "Microservices"],
    },
    {
        name: "AI / ML",
        color: "#F0C020",
        textColor: "#121212",
        techs: ["Gemini", "RAG", "Prompt Engineering", "MCP", "Vector Search", "AI Agents", "LangChain"],
    },
    {
        name: "DevOps",
        color: "#121212",
        textColor: "#fff",
        techs: ["Docker", "Kubernetes", "AWS", "EC2", "Lambda", "S3", "CloudFront", "GitHub Actions", "CI/CD"],
    },
    {
        name: "Databases",
        color: "#D02020",
        textColor: "#fff",
        techs: ["PostgreSQL", "MongoDB", "Redis", "Prisma"],
    },
    {
        name: "Frontend",
        color: "#1040C0",
        textColor: "#fff",
        techs: ["React", "Next.js", "Tailwind", "Framer Motion", "Shopify"],
    },
];

const favStack = ["Java", "Spring Boot", "Docker", "React", "AWS", "Redis", "MongoDB", "Postgres", "Kubernetes", "Gemini", "Python"];

export default function TechStack() {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    return (
        <section
            className="section-divider py-16 lg:py-24"
            style={{ background: "#F0F0F0" }}
            id="skills"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-end gap-6 mb-12 border-b-4 border-black pb-6">
                    <div>
                        <p className="label-text mb-2" style={{ color: "#1040C0" }}>Arsenal</p>
                        <h2 className="section-heading text-4xl sm:text-5xl" style={{ color: "#121212" }}>
                            Technical Skills
                        </h2>
                    </div>
                </div>

                {/* Category tabs */}
                <div className="flex flex-wrap gap-2 mb-8">
                    <button
                        onClick={() => setActiveCategory(null)}
                        className="btn-bauhaus text-xs"
                        style={{
                            background: activeCategory === null ? "#121212" : "#fff",
                            color: activeCategory === null ? "#fff" : "#121212",
                            boxShadow: "3px 3px 0px 0px #121212",
                        }}
                    >
                        All
                    </button>
                    {techCategories.map(({ name, color }) => (
                        <button
                            key={name}
                            onClick={() => setActiveCategory(activeCategory === name ? null : name)}
                            className="btn-bauhaus text-xs"
                            style={{
                                background: activeCategory === name ? color : "#fff",
                                color: activeCategory === name ? (color === "#F0C020" ? "#121212" : "#fff") : "#121212",
                                boxShadow: "3px 3px 0px 0px #121212",
                            }}
                        >
                            {name}
                        </button>
                    ))}
                </div>

                {/* Skill grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-black shadow-hard-lg mb-12">
                    {techCategories
                        .filter((c) => !activeCategory || c.name === activeCategory)
                        .map(({ name, color, textColor, techs }, idx) => (
                            <motion.div
                                key={name}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3, delay: idx * 0.05 }}
                                className="p-6 border-b-2 border-r-0 lg:border-r-2"
                                style={{
                                    borderColor: "#121212",
                                    background: "#fff",
                                }}
                            >
                                {/* Category header */}
                                <div
                                    className="flex items-center gap-2 mb-4 px-3 py-2 border-2 border-black"
                                    style={{ background: color }}
                                >
                                    <span className="label-text text-xs" style={{ color: textColor }}>
                                        {name}
                                    </span>
                                </div>
                                {/* Tech pills */}
                                <div className="flex flex-wrap gap-2">
                                    {techs.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2 py-1 text-xs font-bold border-2 border-black uppercase tracking-wide shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                                            style={{ background: "#F0F0F0", color: "#121212", fontFamily: "Outfit, sans-serif" }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                </div>

                {/* "Stack I Love" horizontal strip */}
                <div
                    className="border-2 border-black p-6 shadow-hard-md"
                    style={{ background: "#1040C0" }}
                >
                    <p className="label-text text-white text-center mb-4">Stack I Love</p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        {favStack.map((tech, i) => (
                            <motion.div
                                key={tech}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: i * 0.05 }}
                                whileHover={{ scale: 1.15, rotate: -3 }}
                                className="flex items-center justify-center px-3 py-2 border-2 border-white font-black text-xs uppercase tracking-wide cursor-default"
                                style={{
                                    background: i % 3 === 0 ? "#D02020" : i % 3 === 1 ? "#F0C020" : "#fff",
                                    color: i % 3 === 0 ? "#fff" : "#121212",
                                }}
                            >
                                {tech}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
