import Link from "next/link";
import { ExternalLink, Mail, User } from "lucide-react";

const footerLinks = [
    { href: "/projects", label: "Projects" },
    { href: "/experience", label: "Experience" },
    { href: "/blog", label: "Blog" },
    { href: "/architecture", label: "Architecture" },
    { href: "/now", label: "Now" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
];

const socials = [
    { href: "https://github.com/hardiksingla", label: "GitHub", icon: ExternalLink },
    { href: "https://linkedin.com/in/hardiksingla", label: "LinkedIn", icon: User },
    { href: "mailto:hardiksingla@email.com", label: "Email", icon: Mail },
];

export default function Footer() {
    return (
        <footer
            className="section-divider"
            style={{ background: "#121212", color: "#F0F0F0", borderTop: "4px solid #121212" }}
        >
            {/* Top strip */}
            <div
                className="border-b-4"
                style={{ background: "#D02020", borderColor: "#F0F0F0" }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="label-text text-white">Available for Full-Time Roles — 2026</p>
                    <Link
                        href="/contact"
                        className="btn-bauhaus"
                        style={{ background: "#F0C020", color: "#121212", borderColor: "#121212", boxShadow: "4px 4px 0px 0px #fff" }}
                    >
                        Get in Touch <ExternalLink size={14} />
                    </Link>
                </div>
            </div>

            {/* Main footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center gap-1">
                                <div className="w-4 h-4 rounded-full" style={{ background: "#D02020" }} />
                                <div className="w-4 h-4" style={{ background: "#1040C0" }} />
                                <div
                                    className="w-0 h-0"
                                    style={{
                                        borderLeft: "8px solid transparent",
                                        borderRight: "8px solid transparent",
                                        borderBottom: "14px solid #F0C020",
                                    }}
                                />
                            </div>
                            <span className="font-black text-xl uppercase tracking-tighter text-white">
                                Hardik<span style={{ color: "#D02020" }}>.</span>
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: "#aaa", fontFamily: "Outfit, sans-serif" }}>
                            Building AI Agents, Backend Systems, and Cloud Infrastructure. CS Student @ VIT Vellore.
                        </p>
                        <div className="flex items-center gap-3 mt-6">
                            {socials.map(({ href, label, icon: Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-10 h-10 border-2 border-[#444] flex items-center justify-center transition-all duration-200 hover:border-white hover:bg-white hover:text-black"
                                    style={{ color: "#aaa" }}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <p className="label-text mb-4" style={{ color: "#F0C020" }}>Navigation</p>
                        <div className="flex flex-col gap-2">
                            {footerLinks.map(({ href, label }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="text-sm transition-colors duration-200 hover:text-white"
                                    style={{ color: "#aaa", fontFamily: "Outfit, sans-serif" }}
                                >
                                    {label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Current status */}
                    <div>
                        <p className="label-text mb-4" style={{ color: "#F0C020" }}>Current Status</p>
                        <div className="space-y-3">
                            {[
                                { dot: "#D02020", text: "SDE Intern @ Swiffy Labs" },
                                { dot: "#F0C020", text: "Building Production AI Agents" },
                                { dot: "#1040C0", text: "Learning Kafka & Kubernetes" },
                                { dot: "#D02020", text: "Open to Full-Time Roles (2026)" },
                            ].map(({ dot, text }) => (
                                <div key={text} className="flex items-center gap-3">
                                    <div
                                        className="w-2 h-2 rounded-full flex-shrink-0"
                                        style={{ background: dot }}
                                    />
                                    <span className="text-sm" style={{ color: "#aaa", fontFamily: "Outfit, sans-serif" }}>
                                        {text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div
                    className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
                    style={{ borderTop: "2px solid #333" }}
                >
                    <p className="text-xs" style={{ color: "#555", fontFamily: "Outfit, sans-serif" }}>
                        © 2026 Hardik Singla. Designed & Built by Hardik Singla.
                    </p>
                    <p className="text-xs" style={{ color: "#555", fontFamily: "Outfit, sans-serif" }}>
                        Built with Next.js · Tailwind · Framer Motion
                    </p>
                </div>
            </div>
        </footer>
    );
}
