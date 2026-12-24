
import React, { useEffect, useRef, useState } from "react";
import "./MicrobusComparison.css";
import { ArrowRight, Check } from "lucide-react";

const defaultContent = {
    title: "Noah or HiAce - Which Should You Choose?",

    subtitle:
        "There is no universal answer based only on the name of the vehicle.",

    compareLabel: "Compare:",

    columns: [
        [
            "Actual passenger requirement",
            "Available vehicle capacity",
            "Route",
            "Wedding, family, tour or corporate use",
        ],
        [
            "Luggage",
            "Number of vehicles",
            "Trip duration/timing",
        ],
    ],

    itembg: "",

    icon: "dot",

    border : "",
    note:
        "Actual seating can vary by vehicle configuration, so confirm the capacity of the proposed vehicle.",
};

export default function MicrobusComparison({
    content = {},
    className = "",
    styles = {},
}) {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    const data = {
        ...defaultContent,
        ...content,
    };

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    // Flatten all comparison items into one array
    const comparisonItems = data.columns?.flat() || [];

    return (
        <section
            ref={sectionRef}
            className={`microbus-comparison w-full overflow-hidden ${visible ? "is-visible" : ""
                } ${className}`}
        >
            <div>
                {/* Heading */}
                <div className={`mb-5 mc-header ${styles.header || ""}`}>
                    <h2
                        className={`mb-3 text-xl font-bold leading-normal text-[#202536] sm:text-2xl lg:text-3xl ${styles.title || ""
                            }`}
                    >
                        {data.title}
                    </h2>

                    <p
                        className={`text-xs leading-6 text-[#747B87] sm:text-[17px] ${styles.subtitle || ""
                            }`}
                    >
                        {data.subtitle}
                    </p>
                </div>

                {/* Compare Label */}
                <p className="mc-label mb-3 text-xs font-medium text-[#59606C] sm:text-sm">
                    {data.compareLabel}
                </p>

                {/* Comparison Items */}
                <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2  ${data.icon != 'dot' ? 'lg:grid-cols-4' : "lg:grid-cols-3"}`}>
                    {comparisonItems.map((item, index) => (
                        <div
                            key={`${item}-${index}`}
                            style={{
                                "--item-delay": `${index * 100}ms`,
                            }}
                            className={`mc-item  ${data.border || ''} flex min-h-[48px] items-center rounded-[12px] ${data.itembg || "bg-white"
                                } px-4 py-4 text-xs font-semibold text-[#202536] sm:min-h-[52px] sm:text-[15px] ${styles.item || ""
                                }`}
                        >
                            {data.icon == 'dot' ? <span className="mc-bullet mr-2 text-2xl font-bold leading-none text-[#E62E77]">
                                •
                            </span> : <Check className="mr-3 text-[#E62E77] text-base" size={20}/>}

                            {item}
                        </div>
                    ))}
                </div>

                {/* Bottom Note */}
                {data.note && (
                    <p
                        className={`mc-note mt-5 text-xs leading-6 text-[#747B87] sm:mt-6 sm:text-sm ${styles.note || ""
                            }`}
                    >
                        {data.note}
                    </p>
                )}
            </div>
        </section>
    );
}
