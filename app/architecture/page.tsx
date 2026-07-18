"use client";

import { motion } from "framer-motion";

const diagrams = [
    {
        title: "AI Agent Architecture",
        description: "Production MCP-based AI Agent with tool orchestration and knowledge base integration",
        color: "#D02020",
        textColor: "#fff",
        nodes: [
            { label: "User Input", shape: "rect", color: "#fff", textColor: "#121212" },
            { label: "Agent Core", shape: "rect", color: "#D02020", textColor: "#fff" },
            { label: "MCP Server", shape: "rect", color: "#1040C0", textColor: "#fff" },
            { label: "Tool A: KB Search", shape: "rect", color: "#F0C020", textColor: "#121212" },
            { label: "Tool B: API Call", shape: "rect", color: "#F0C020", textColor: "#121212" },
            { label: "LLM (Gemini)", shape: "circle", color: "#121212", textColor: "#fff" },
            { label: "Response", shape: "rect", color: "#22c55e", textColor: "#fff" },
        ],
        flow: "User Input → Agent Core → MCP Server → Tools → LLM → Response",
    },
    {
        title: "VideoBoard System Design",
        description: "Event-driven video management with Google Pub/Sub and AI processing pipeline",
        color: "#1040C0",
        textColor: "#fff",
        nodes: [
            { label: "Gmail API", shape: "rect", color: "#D02020", textColor: "#fff" },
            { label: "Google Pub/Sub", shape: "rect", color: "#1040C0", textColor: "#fff" },
            { label: "Next.js App", shape: "rect", color: "#fff", textColor: "#121212" },
            { label: "MCP Server", shape: "rect", color: "#1040C0", textColor: "#fff" },
            { label: "Gemini Vision", shape: "circle", color: "#121212", textColor: "#fff" },
            { label: "Video Store", shape: "rect", color: "#F0C020", textColor: "#121212" },
        ],
        flow: "Gmail → Pub/Sub → MCP → Gemini → Tagged Storage → Dashboard",
    },
    {
        title: "RAG Pipeline",
        description: "Retrieval-Augmented Generation system for ProDev AI desktop application",
        color: "#F0C020",
        textColor: "#121212",
        nodes: [
            { label: "User Query", shape: "rect", color: "#D02020", textColor: "#fff" },
            { label: "Embedding Model", shape: "rect", color: "#1040C0", textColor: "#fff" },
            { label: "ChromaDB", shape: "circle", color: "#121212", textColor: "#fff" },
            { label: "Top-K Chunks", shape: "rect", color: "#F0C020", textColor: "#121212" },
            { label: "Gemini LLM", shape: "circle", color: "#121212", textColor: "#fff" },
            { label: "Grounded Answer", shape: "rect", color: "#22c55e", textColor: "#fff" },
        ],
        flow: "Query → Embed → Vector Search → Context → LLM → Answer",
    },
    {
        title: "AWS Deployment Architecture",
        description: "Cloud-native deployment for production full-stack applications at Sooru.ai",
        color: "#121212",
        textColor: "#fff",
        nodes: [
            { label: "CloudFront CDN", shape: "rect", color: "#F0C020", textColor: "#121212" },
            { label: "S3 (Static)", shape: "rect", color: "#D02020", textColor: "#fff" },
            { label: "EC2 (API)", shape: "rect", color: "#1040C0", textColor: "#fff" },
            { label: "RDS / MongoDB", shape: "rect", color: "#121212", textColor: "#fff" },
            { label: "Lambda (Async)", shape: "rect", color: "#D02020", textColor: "#fff" },
            { label: "GitHub Actions", shape: "circle", color: "#444", textColor: "#fff" },
        ],
        flow: "GitHub → CI/CD → EC2 + S3 + CloudFront → Users",
    },
    {
        title: "Behavioral Biometrics Pipeline",
        description: "Real-time browser behavior analysis and ML classification for exam integrity",
        color: "#D02020",
        textColor: "#fff",
        nodes: [
            { label: "Browser Extension", shape: "rect", color: "#1040C0", textColor: "#fff" },
            { label: "Event Collector", shape: "rect", color: "#D02020", textColor: "#fff" },
            { label: "Feature Extractor", shape: "rect", color: "#F0C020", textColor: "#121212" },
            { label: "ML Model", shape: "circle", color: "#121212", textColor: "#fff" },
            { label: "Suspicion Score", shape: "rect", color: "#D02020", textColor: "#fff" },
            { label: "Proctor Dashboard", shape: "rect", color: "#22c55e", textColor: "#fff" },
        ],
        flow: "Browser Events → Features → ML Model → Score → Alert",
    },
    {
        title: "Microservices CI/CD Pipeline",
        description: "GitHub Actions → Docker → Kubernetes deployment workflow for backend services",
        color: "#1040C0",
        textColor: "#fff",
        nodes: [
            { label: "Git Push", shape: "rect", color: "#444", textColor: "#fff" },
            { label: "GitHub Actions", shape: "rect", color: "#121212", textColor: "#fff" },
            { label: "Docker Build", shape: "rect", color: "#D02020", textColor: "#fff" },
            { label: "Docker Registry", shape: "circle", color: "#1040C0", textColor: "#fff" },
            { label: "Kubernetes", shape: "rect", color: "#1040C0", textColor: "#fff" },
            { label: "Production", shape: "rect", color: "#22c55e", textColor: "#fff" },
        ],
        flow: "Push → Build → Test → Image → K8s Deploy → Production",
    },
];

export default function ArchitecturePage() {
    return (
        <main className="pt-24 pb-24 min-h-screen" style={{ background: "#F0F0F0" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16 border-b-4 border-black pb-8">
                    <p className="label-text mb-3" style={{ color: "#D02020" }}>System Design</p>
                    <h1 className="display-heading text-5xl sm:text-6xl lg:text-7xl" style={{ color: "#121212" }}>
                        Architecture Gallery
                    </h1>
                    <p className="mt-4 text-lg font-medium max-w-2xl" style={{ color: "#555" }}>
                        System design diagrams for AI agents, distributed systems, and cloud infrastructure.
                    </p>
                </div>

                {/* Gallery grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {diagrams.map((diag, i) => (
                        <motion.div
                            key={diag.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="card-bauhaus overflow-hidden"
                        >
                            {/* Header */}
                            <div
                                className="px-6 pt-6 pb-4 border-b-2 border-black"
                                style={{ background: diag.color }}
                            >
                                <p className="label-text text-xs mb-1" style={{ color: diag.textColor, opacity: 0.7 }}>
                                    Architecture
                                </p>
                                <h3
                                    className="font-black text-xl uppercase"
                                    style={{ color: diag.textColor }}
                                >
                                    {diag.title}
                                </h3>
                                <p className="text-sm font-medium mt-1" style={{ color: diag.textColor, opacity: 0.8 }}>
                                    {diag.description}
                                </p>
                            </div>

                            {/* Diagram body */}
                            <div className="p-6 bg-white">
                                {/* Flow nodes */}
                                <div className="flex flex-wrap items-center gap-2 mb-4">
                                    {diag.nodes.map((node, ni) => (
                                        <div key={node.label} className="flex items-center gap-2">
                                            <div
                                                className="px-2 py-1 text-xs font-bold border-2 border-black"
                                                style={{
                                                    background: node.color,
                                                    color: node.textColor,
                                                    borderRadius: node.shape === "circle" ? "9999px" : "0",
                                                    fontFamily: "Outfit, sans-serif",
                                                    textTransform: "uppercase",
                                                }}
                                            >
                                                {node.label}
                                            </div>
                                            {ni < diag.nodes.length - 1 && (
                                                <span className="text-gray-400 font-bold">→</span>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Flow summary */}
                                <div
                                    className="border-2 border-black p-3 mt-3"
                                    style={{ background: "#121212" }}
                                >
                                    <p className="label-text text-[10px] mb-1" style={{ color: "#F0C020" }}>
                                        Data Flow
                                    </p>
                                    <p className="text-xs font-mono" style={{ color: "#aaa" }}>
                                        {diag.flow}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
