
import React, { useEffect, useRef, useState } from "react";
import "./../../../style/WhyUtshobEventRentalSection.css";

const defaultStats = [
    {
        id: 1,
        number: "800+",
        label: "Programs",
    },
    {
        id: 2,
        number: "1,500+",
        label: "Services Delivered",
    },
    {
        id: 3,
        number: "2,000+",
        label: "Verified Providers",
    },
];

const AnimatedCounter = ({ number, active, duration = 2000 }) => {
    const [count, setCount] = useState(0);

    const target = parseInt(String(number).replace(/,/g, ""), 10) || 0;
    const suffix = String(number).replace(/^[\d,]+/, "");

    useEffect(() => {
        if (!active) return;

        let animationFrame;
        let startTime = null;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(target * easedProgress);

            setCount(currentValue);

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [active, target, duration]);

    return (
        <>
            {count.toLocaleString("en-US")}
            {suffix}
        </>
    );
};

const WhyUtshobEventRentalSection = ({
    stats = defaultStats,
    title = "Why Use Utshob for Event Rental?",
    subtitle = "Define what your program actually needs, receive relevant bids and compare before booking.",
    note = "One requirement can cover Pandal, furniture, Chef/Waiter manpower, Crockery and Cookware.",
}) => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.25 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`utshob-rental-stats ${isVisible ? "stats-visible" : ""
                }`}
        >
            <div>
                {/* Heading */}
                <div className="rental-stats-heading">
                    <h2 className="text-2xl font-bold leading-tight tracking-normal text-[#202534] sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mt-2 text-xs leading-6 text-[#747984] sm:text-[14px]">
                        {subtitle}
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                    {stats.map((stat, index) => (
                        <article
                            key={stat.id}
                            className="rental-stat-card"
                            style={{ "--stat-index": index }}
                        >
                            <span className="rental-stat-number">
                                <AnimatedCounter
                                    number={stat.number}
                                    active={isVisible}
                                    duration={2200}
                                />
                            </span>

                            <h3 className="rental-stat-label">
                                {stat.label}
                            </h3>

                        </article>
                    ))}
                </div>

                {/* Bottom Note */}
                <p className="rental-stats-note">
                    {note}
                </p>
            </div>
        </section>
    );
};

export default WhyUtshobEventRentalSection;
