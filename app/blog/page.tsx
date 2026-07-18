"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Tag } from "lucide-react";

const blogs = [
    {
        title: "Building Production AI Agents with Java & MCP",
        excerpt:
            "How I designed an enterprise-grade AI agent using Java, Spring Boot, and the Model Context Protocol — lessons from building at Swiffy Labs.",
        tags: ["Java", "AI Agents", "MCP", "Spring Boot"],
        readTime: "8 min read",
        date: "Jul 2026",
        color: "#D02020",
        textColor: "#fff",
    },
    {
        title: "Understanding the Model Context Protocol (MCP)",
        excerpt:
            "A deep dive into MCP — what it is, why it matters for AI Agent tooling, and how to build your own MCP server from scratch.",
        tags: ["MCP", "AI", "Protocol"],
        readTime: "6 min read",
        date: "Jun 2026",
        color: "#1040C0",
        textColor: "#fff",
    },
    {
        title: "Kafka Offset Management — A Practical Guide",
        excerpt:
            "Everything I learned about consumer group offsets, at-least-once delivery guarantees, and rebalancing strategies in production Kafka.",
        tags: ["Kafka", "Distributed Systems"],
        readTime: "10 min read",
        date: "May 2026",
        color: "#F0C020",
        textColor: "#121212",
    },
    {
        title: "Redis vs PostgreSQL — When to Use Which",
        excerpt:
            "A practical breakdown of caching vs persistence, with real examples from production systems I've built.",
        tags: ["Redis", "PostgreSQL", "Databases"],
        readTime: "7 min read",
        date: "Apr 2026",
        color: "#121212",
        textColor: "#fff",
    },
    {
        title: "My AWS Deployment Architecture for Full-Stack Apps",
        excerpt:
            "EC2, CloudFront, S3, Lambda — how I architect cloud deployments for scalable, cost-efficient production applications.",
        tags: ["AWS", "DevOps", "Cloud"],
        readTime: "9 min read",
        date: "Mar 2026",
        color: "#D02020",
        textColor: "#fff",
    },
    {
        title: "React Context for AI-Driven Applications",
        excerpt:
            "Managing complex, streaming AI state in React using Context API, reducers, and optimistic updates.",
        tags: ["React", "AI", "State Management"],
        readTime: "5 min read",
        date: "Feb 2026",
        color: "#1040C0",
        textColor: "#fff",
    },
];

export default function BlogPage() {
    return (
        <main className="pt-24 pb-24 min-h-screen" style={{ background: "#F0F0F0" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16 border-b-4 border-black pb-8">
                    <p className="label-text mb-3" style={{ color: "#1040C0" }}>Writing</p>
                    <h1 className="display-heading text-5xl sm:text-6xl lg:text-7xl" style={{ color: "#121212" }}>
                        Technical Blog
                    </h1>
                    <p className="mt-4 text-lg font-medium max-w-2xl" style={{ color: "#555" }}>
                        Sharing what I learn building AI systems, distributed backends, and cloud infrastructure.
                    </p>
                </div>

                {/* Blog grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-black shadow-hard-lg">
                    {blogs.map((blog, i) => (
                        <motion.article
                            key={blog.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                            className="border-b-2 border-r-0 md:border-r-2 cursor-pointer group transition-all duration-200 hover:bg-black"
                            style={{ borderColor: "#121212", background: "#fff" }}
                        >
                            {/* Color strip */}
                            <div
                                className="h-2"
                                style={{ background: blog.color }}
                            />
                            <div className="p-6">
                                {/* Meta */}
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="flex items-center gap-1 label-text text-[10px]" style={{ color: "#888" }}>
                                        <Clock size={10} /> {blog.readTime}
                                    </span>
                                    <span className="label-text text-[10px]" style={{ color: "#888" }}>
                                        {blog.date}
                                    </span>
                                </div>

                                <h2 className="font-black text-lg uppercase leading-tight mb-3 transition-colors duration-200 group-hover:text-white" style={{ color: "#121212" }}>
                                    {blog.title}
                                </h2>

                                <p className="text-sm leading-relaxed mb-4 transition-colors duration-200 group-hover:text-gray-300" style={{ color: "#666", fontFamily: "Outfit, sans-serif" }}>
                                    {blog.excerpt}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {blog.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="flex items-center gap-1 text-[10px] px-2 py-0.5 border border-current font-bold uppercase transition-colors duration-200 group-hover:border-white group-hover:text-white"
                                            style={{ color: blog.color === "#F0C020" ? "#D02020" : blog.color }}
                                        >
                                            <Tag size={8} /> {tag}
                                        </span>
                                    ))}
                                </div>

                                <button
                                    className="flex items-center gap-1 label-text text-xs transition-colors duration-200 group-hover:text-white"
                                    style={{ color: blog.color === "#F0C020" ? "#D02020" : blog.color }}
                                >
                                    Read Article <ArrowRight size={12} />
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Coming soon banner */}
                <div
                    className="mt-8 border-2 border-black p-6 text-center shadow-hard-md"
                    style={{ background: "#F0C020" }}
                >
                    <p className="font-black text-xl uppercase" style={{ color: "#121212" }}>
                        More Articles Coming Soon
                    </p>
                    <p className="text-sm font-medium mt-1" style={{ color: "#555" }}>
                        I write about things I build in production — check back regularly.
                    </p>
                </div>
            </div>
        </main>
    );
}
