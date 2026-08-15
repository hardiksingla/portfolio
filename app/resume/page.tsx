"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, FileText, ExternalLink } from "lucide-react";

export default function ResumePage() {
    const [downloading, setDownloading] = useState(false);

    const handleDownload = () => {
        setDownloading(true);
        setTimeout(() => setDownloading(false), 2000);
        window.open("https://drive.google.com/file/d/1-b04L7S1SG-Q6hDqUIM-R3lcv4gtYLBG/view?usp=drive_link", "_blank");
    };

    return (
        <main className="pt-24 pb-24 min-h-screen" style={{ background: "#F0F0F0" }}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12 border-b-4 border-black pb-8">
                    <p className="label-text mb-3" style={{ color: "#D02020" }}>Career Document</p>
                    <h1 className="display-heading text-5xl sm:text-6xl" style={{ color: "#121212" }}>
                        Resume
                    </h1>
                </div>

                {/* Action bar */}
                <div
                    className="flex flex-wrap items-center gap-4 mb-8 p-4 border-2 border-black shadow-hard-md"
                    style={{ background: "#F0C020" }}
                >
                    <div className="flex items-center gap-2">
                        <FileText size={18} style={{ color: "#121212" }} />
                        <span className="font-bold text-sm uppercase" style={{ color: "#121212" }}>
                            Hardik_Singla_Resume.pdf
                        </span>
                    </div>
                    <div className="flex gap-3 ml-auto">
                        <button
                            onClick={handleDownload}
                            className="btn-bauhaus btn-red"
                            disabled={downloading}
                        >
                            <Download size={16} />
                            {downloading ? "Downloading..." : "Download PDF"}
                        </button>
                        <a
                            href="https://drive.google.com/file/d/1-b04L7S1SG-Q6hDqUIM-R3lcv4gtYLBG/view?usp=drive_link"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-bauhaus btn-white"
                        >
                            <ExternalLink size={16} /> Open in New Tab
                        </a>
                    </div>
                </div>

                {/* PDF Viewer placeholder */}
                <div
                    className="border-4 border-black shadow-hard-lg overflow-hidden"
                    style={{ minHeight: "800px" }}
                >
                    <iframe
                        src="https://drive.google.com/file/d/1-b04L7S1SG-Q6hDqUIM-R3lcv4gtYLBG/preview?usp=drive_link"
                        className="w-full"
                        style={{ height: "800px", background: "#fff" }}
                        title="Hardik Singla Resume"
                    />
                </div>

                {/* If no PDF */}
                <div
                    className="mt-4 border-2 border-black p-4 flex items-center gap-3"
                    style={{ background: "#fff" }}
                >
                    <div className="w-2 h-2 rounded-full" style={{ background: "#F0C020" }} />
                    <p className="text-sm font-medium" style={{ color: "#666" }}>
                        If the PDF doesn&apos;t load, use the Download button above or{" "}
                        <a href="https://drive.google.com/file/d/1-b04L7S1SG-Q6hDqUIM-R3lcv4gtYLBG/view?usp=drive_link" className="font-bold underline" style={{ color: "#D02020" }}>
                            click here to open it directly
                        </a>
                        .
                    </p>
                </div>

                {/* Quick highlights */}
                <div className="mt-12">
                    <h2 className="section-heading text-3xl mb-6" style={{ color: "#121212" }}>
                        Quick Highlights
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-2 border-black shadow-hard-md">
                        {[
                            { label: "Experience", items: ["Swiffy Labs", "Sooru.ai", "THRD"], color: "#D02020" },
                            { label: "Education", items: ["B.Tech CS", "VIT Vellore", "2022–2026"], color: "#1040C0" },
                            { label: "Certifications", items: ["AWS SAA", "Preparing: CKA", "Preparing: Docker"], color: "#F0C020" },
                        ].map(({ label, items, color }, i) => (
                            <div
                                key={label}
                                className="p-6 border-r-2 last:border-r-0"
                                style={{ borderColor: "#121212", background: "#fff" }}
                            >
                                <div
                                    className="inline-block px-2 py-1 border-2 border-black mb-4"
                                    style={{ background: color, color: color === "#F0C020" ? "#121212" : "#fff" }}
                                >
                                    <span className="label-text text-xs">{label}</span>
                                </div>
                                <ul className="space-y-2">
                                    {items.map((item) => (
                                        <li key={item} className="flex items-center gap-2 text-sm font-bold" style={{ color: "#121212" }}>
                                            <span style={{ color, fontWeight: 900 }}>→</span> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
