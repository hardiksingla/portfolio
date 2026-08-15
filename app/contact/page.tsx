"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Mail, MapPin, Send, Check, Code2, User } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';

const contactLinks = [
    {
        label: "GitHub",
        value: "github.com/hardiksingla",
        href: "https://github.com/hardiksingla",
        icon: Code2,
        color: "#121212",
        textColor: "#fff",
    },
    {
        label: "LinkedIn",
        value: "linkedin.com/in/hardiksingla",
        href: "https://www.linkedin.com/in/hardik-singla-163112232/",
        icon: User,
        color: "#1040C0",
        textColor: "#fff",
    },
    {
        label: "Email",
        value: "07hardiksingla@gmail.com",
        href: "mailto:07hardiksingla@gmail.com",
        icon: Mail,
        color: "#D02020",
        textColor: "#fff",
    },
    {
        label: "Location",
        value: "Bangalore, India",
        href: "#",
        icon: MapPin,
        color: "#F0C020",
        textColor: "#121212",
    },
];

export default function ContactPage() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [state, handleSubmit] = useForm("xppajavk");

    return (
        <main className="pt-24 pb-24 min-h-screen" style={{ background: "#F0F0F0" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16 border-b-4 border-black pb-8">
                    <p className="label-text mb-3" style={{ color: "#D02020" }}>Let&apos;s Talk</p>
                    <h1 className="display-heading text-5xl sm:text-6xl lg:text-7xl" style={{ color: "#121212" }}>
                        Get In Touch
                    </h1>
                    <p className="mt-4 text-lg font-medium max-w-2xl" style={{ color: "#555" }}>
                        Open to full-time roles, internships, and interesting problems. Let&apos;s connect.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left: Contact cards */}
                    <div>
                        <h2 className="section-heading text-2xl mb-6" style={{ color: "#121212" }}>
                            Reach Me On
                        </h2>
                        <div className="space-y-3 mb-8">
                            {contactLinks.map(({ label, value, href, icon: Icon, color, textColor }, i) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    target={href.startsWith("http") ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: i * 0.1 }}
                                    className="flex items-center gap-4 p-4 border-2 border-black shadow-hard-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-hard-md"
                                    style={{ background: color, textDecoration: "none" }}
                                >
                                    <div
                                        className="w-10 h-10 flex items-center justify-center border-2 flex-shrink-0"
                                        style={{ borderColor: textColor, background: "rgba(255,255,255,0.15)" }}
                                    >
                                        <Icon size={18} style={{ color: textColor }} />
                                    </div>
                                    <div>
                                        <p className="label-text text-xs" style={{ color: textColor, opacity: 0.7 }}>
                                            {label}
                                        </p>
                                        <p className="font-bold text-sm" style={{ color: textColor }}>
                                            {value}
                                        </p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        {/* Availability */}
                        <div
                            className="border-2 border-black p-6 shadow-hard-md"
                            style={{ background: "#1040C0" }}
                        >
                            <p className="label-text text-white mb-3">Current Availability</p>
                            <div className="space-y-2">
                                {[
                                    { status: "✓", text: "Open to Full-Time SWE Roles (2026)", color: "#F0C020" },
                                    { status: "✓", text: "Open to AI/Backend Internships", color: "#F0C020" },
                                    { status: "✓", text: "Open to Freelance Projects", color: "#F0C020" },
                                ].map(({ status, text, color }) => (
                                    <div key={text} className="flex items-center gap-2">
                                        <span className="font-black text-sm" style={{ color }}>
                                            {status}
                                        </span>
                                        <span className="text-sm font-medium text-white">{text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Contact form */}
                    <div>
                        <h2 className="section-heading text-2xl mb-6" style={{ color: "#121212" }}>
                            Send A Message
                        </h2>

                        {state.succeeded ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="border-4 border-black p-12 text-center shadow-hard-lg"
                                style={{ background: "#D02020" }}
                            >
                                <div
                                    className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center mx-auto mb-6"
                                    style={{ background: "rgba(255,255,255,0.15)" }}
                                >
                                    <Check size={32} className="text-white" />
                                </div>
                                <h3 className="font-black text-2xl uppercase text-white mb-2">Message Sent!</h3>
                                <p className="text-white/80 text-sm">
                                    Thanks! I&apos;ll get back to you within 24 hours.
                                </p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="btn-bauhaus btn-white mt-6"
                                >
                                    Send Another
                                </button>
                            </motion.div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="border-4 border-black p-6 shadow-hard-lg"
                                style={{ background: "#fff" }}
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                    {[
                                        { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                                        { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                                    ].map(({ id, label, type, placeholder }) => (
                                        <div key={id}>
                                            <label className="label-text text-xs block mb-1" style={{ color: "#121212" }}>
                                                {label}
                                            </label>
                                            <input
                                                id={id}
                                                name={id}
                                                type={type}
                                                required
                                                placeholder={placeholder}
                                                value={form[id as keyof typeof form]}
                                                onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
                                                className="w-full border-2 border-black p-3 text-sm font-medium outline-none transition-all duration-200 focus:shadow-hard-sm"
                                                style={{ background: "#F0F0F0", fontFamily: "Outfit, sans-serif" }}
                                            />
                                            <ValidationError prefix={label} field={id} errors={state.errors} />
                                        </div>
                                    ))}
                                </div>

                                <div className="mb-4">
                                    <label className="label-text text-xs block mb-1" style={{ color: "#121212" }}>
                                        Subject
                                    </label>
                                    <input
                                        id="subject"
                                        name="subject"
                                        type="text"
                                        required
                                        placeholder="What's this about?"
                                        value={form.subject}
                                        onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                                        className="w-full border-2 border-black p-3 text-sm font-medium outline-none transition-all duration-200 focus:shadow-hard-sm"
                                        style={{ background: "#F0F0F0", fontFamily: "Outfit, sans-serif" }}
                                    />
                                    <ValidationError prefix="Subject" field="subject" errors={state.errors} />
                                </div>

                                <div className="mb-6">
                                    <label className="label-text text-xs block mb-1" style={{ color: "#121212" }}>
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        placeholder="Tell me about the role, project, or just say hi..."
                                        value={form.message}
                                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                                        className="w-full border-2 border-black p-3 text-sm font-medium outline-none resize-none transition-all duration-200 focus:shadow-hard-sm"
                                        style={{ background: "#F0F0F0", fontFamily: "Outfit, sans-serif" }}
                                    />
                                    <ValidationError prefix="Message" field="message" errors={state.errors} />
                                </div>

                                <button
                                    type="submit"
                                    disabled={state.submitting}
                                    className="btn-bauhaus btn-red w-full justify-center"
                                >
                                    {state.submitting ? (
                                        <>Sending<span className="animate-pulse">...</span></>
                                    ) : (
                                        <><Send size={16} /> Send Message</>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
