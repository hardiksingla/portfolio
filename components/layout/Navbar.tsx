"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/experience", label: "Experience" },
    { href: "/blog", label: "Blog" },
    { href: "/architecture", label: "Architecture" },
    { href: "/now", label: "Now" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "shadow-hard-sm" : ""
                }`}
            style={{
                background: "#F0F0F0",
                borderBottom: "4px solid #121212",
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Geometric Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative flex items-center gap-1">
                            {/* Circle */}
                            <div
                                className="w-4 h-4 rounded-full transition-transform duration-200 group-hover:scale-110"
                                style={{ background: "#D02020" }}
                            />
                            {/* Square */}
                            <div
                                className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
                                style={{ background: "#1040C0" }}
                            />
                            {/* Triangle */}
                            <div
                                className="w-0 h-0 transition-transform duration-200 group-hover:scale-110"
                                style={{
                                    borderLeft: "8px solid transparent",
                                    borderRight: "8px solid transparent",
                                    borderBottom: "14px solid #F0C020",
                                }}
                            />
                        </div>
                        <span
                            className="font-black text-xl uppercase tracking-tighter"
                            style={{ color: "#121212" }}
                        >
                            Hardik<span style={{ color: "#D02020" }}>.</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-6">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="label-text transition-colors duration-200 hover:text-[#D02020]"
                                    style={{
                                        color: isActive ? "#D02020" : "#121212",
                                        borderBottom: isActive ? "2px solid #D02020" : "2px solid transparent",
                                        paddingBottom: "2px",
                                    }}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* CTA */}
                    <div className="hidden lg:flex items-center">
                        <Link
                            href="/contact"
                            className="btn-bauhaus btn-red text-sm"
                        >
                            Hire Me
                        </Link>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="lg:hidden p-2 border-2 border-black transition-all duration-200"
                        style={{ background: menuOpen ? "#121212" : "#fff", color: menuOpen ? "#fff" : "#121212" }}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        id="mobile-menu-btn"
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div
                    className="lg:hidden border-t-4"
                    style={{
                        borderColor: "#121212",
                        background: "#F0F0F0",
                    }}
                >
                    <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="label-text py-3 px-4 border-2 border-black transition-all duration-200 hover:bg-black hover:text-white"
                                    style={{
                                        background: isActive ? "#121212" : "transparent",
                                        color: isActive ? "#fff" : "#121212",
                                    }}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <Link href="/contact" className="btn-bauhaus btn-red mt-2 justify-center">
                            Hire Me
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
