"use client";

import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

const achievements = [
    {
        value: 1,
        suffix: "M+",
        label: "Landing Page Views",
        description: "THRD landing page",
        color: "#D02020",
        textColor: "#fff",
        shape: "rotated",
    },
    {
        value: 100,
        suffix: "K+",
        label: "Qualified Leads",
        description: "Generated via campaigns",
        color: "#1040C0",
        textColor: "#fff",
        shape: "circle",
    },
    {
        value: 90,
        suffix: "%",
        label: "API Improvement",
        description: "Performance gains",
        color: "#F0C020",
        textColor: "#121212",
        shape: "square",
    },
    {
        value: 100,
        suffix: "K+",
        label: "Orders Processed",
        description: "Order packing system",
        color: "#121212",
        textColor: "#fff",
        shape: "circle",
    },
    {
        value: 100,
        suffix: "+",
        label: "Students Mentored",
        description: "IEEE TEMS leadership",
        color: "#D02020",
        textColor: "#fff",
        shape: "square",
    },
    {
        value: 3,
        suffix: "rd",
        label: "DEVSOC Winner",
        description: "National hackathon",
        color: "#F0C020",
        textColor: "#121212",
        shape: "rotated",
    },
];

function CounterCard({
    value,
    suffix,
    label,
    description,
    color,
    textColor,
    shape,
    inView,
}: (typeof achievements)[0] & { inView: boolean }) {
    return (
        <div
            className="relative p-6 border-2 border-black text-center transition-transform duration-200 hover:-translate-y-1 cursor-default"
            style={{ background: color, color: textColor }}
        >
            {/* Shape decoration */}
            <div
                className="absolute top-3 right-3 w-4 h-4"
                style={{
                    background: textColor,
                    opacity: 0.2,
                    borderRadius: shape === "circle" ? "9999px" : "0",
                    transform: shape === "rotated" ? "rotate(45deg)" : "none",
                }}
            />

            {/* Counter */}
            <div className="font-black text-4xl sm:text-5xl leading-none mb-2" style={{ lineHeight: 1 }}>
                {inView ? (
                    <CountUp
                        start={0}
                        end={value}
                        duration={2}
                        separator=","
                    />
                ) : (
                    "0"
                )}
                <span>{suffix}</span>
            </div>

            <p className="font-bold text-sm uppercase tracking-wide mb-1" style={{ opacity: 0.95 }}>
                {label}
            </p>
            <p className="text-xs" style={{ opacity: 0.7, fontFamily: "Outfit, sans-serif" }}>
                {description}
            </p>
        </div>
    );
}

export default function Achievements() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section
            className="section-divider py-16 lg:py-24"
            id="achievements"
            style={{ background: "#F0F0F0" }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-1" style={{ background: "#D02020" }} />
                        <p className="label-text" style={{ color: "#D02020" }}>By The Numbers</p>
                    </div>
                    <h2 className="section-heading text-4xl sm:text-5xl lg:text-6xl" style={{ color: "#121212" }}>
                        Impact &amp; Results
                    </h2>
                </div>

                {/* Grid */}
                <div
                    ref={ref}
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 border-2 border-black shadow-hard-lg"
                >
                    {achievements.map((item, i) => (
                        <div
                            key={item.label}
                            className="border-r-2 border-b-2 last:border-r-0"
                            style={{ borderColor: "#121212" }}
                        >
                            <CounterCard {...item} inView={inView} />
                        </div>
                    ))}
                </div>

                {/* Bottom note */}
                <div className="mt-6 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ background: "#D02020" }} />
                    <p className="text-sm font-medium" style={{ color: "#666" }}>
                        Metrics reflect real production impact across internships and projects.
                    </p>
                </div>
            </div>
        </section>
    );
}
