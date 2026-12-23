
import React, { useState, useEffect, useRef } from "react";
import "./../../style/EventDecorRealExperience.css";

// Default Data
const DEFAULT_EXPERIENCE_DATA = {
    title: "Built on Real Event Experience",
    subtitle:
        "Built from real event-service experience and a growing network of service providers.",
    duration: 2000,
    stats: [
        {
            end: 800,
            suffix: "+",
            title: "Programs",
            description:
                "Experience across weddings, birthdays and other events.",
        },
        {
            end: 1500,
            suffix: "+",
            title: "Services Delivered",
            description:
                "Event services delivered across multiple categories.",
        },
        {
            end: 2000,
            suffix: "+",
            title: "Verified Service Providers",
            description:
                "A growing network of verified event service providers.",
        },
    ],
};

// Counter Hook
const useCounter = (end, duration = 2000, active = false) => {
    const [count, setCount] = useState(0);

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

            // Smooth ease-out
            const easedProgress = 1 - Math.pow(1 - progress, 4);

            setCount(Math.floor(easedProgress * end));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [active, end, duration]);

    return count;
};

// Statistics Item
const StatItem = ({
    end,
    suffix = "+",
    title,
    description,
    duration,
    index,
    active,
}) => {
    const count = useCounter(end, duration, active);

    return (
        <div
            style={{ "--stat-index": index }}
            className="experience-stat flex flex-row sm:flex-col items-start gap-3 sm:gap-y-2 bg-[#F5F6F8] sm:bg-white p-3 sm:p-0"
        >
            {/* Animated Number */}
            <div className="experience-number-wrap shrink-0">
                <h3 className="experience-number mb-0 sm:mb-2 text-xl sm:text-2xl font-bold tracking-normal text-[#E62E77]">
                    {count.toLocaleString("en-US")}
                    {suffix}
                </h3>
            </div>

            {/* Content */}
            <div className="experience-stat-content min-w-0 flex-1">
                <h4 className="mb-1 text-[14px] font-semibold leading-[18px] text-[#111318]">
                    {title}
                </h4>

                {description && (
                    <p className="text-[13px] sm:text-[14px] leading-[20px] text-[#5E6878]">
                        {description}
                    </p>
                )}
            </div>

            {/* Progress Line */}
            <div className="experience-progress">
                <span />
            </div>
        </div>
    );
};

// Main Component
const EventDecorRealExperience = ({
    data = {},
    className = "",
}) => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const {
        title = DEFAULT_EXPERIENCE_DATA.title,
        subtitle = DEFAULT_EXPERIENCE_DATA.subtitle,
        duration = DEFAULT_EXPERIENCE_DATA.duration,
        stats = DEFAULT_EXPERIENCE_DATA.stats,
    } = data;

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
            { threshold: 0.2 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`experience-section w-full ${isVisible ? "experience-visible" : ""
                } ${className}`}
        >
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">

                {/* Left Side */}
                <div className="experience-intro lg:col-span-5">
                    {title && (
                        <h2 className="experience-title mb-4 text-xl sm:text-2xl md:text-3xl font-bold leading-normal text-[#111318]">
                            {title}
                        </h2>
                    )}

                    {subtitle && (
                        <p className="experience-subtitle text-[15px] leading-[23px] text-[#5E6878]">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Right Side: Statistics */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
                    {stats.map((stat, index) => (
                        <StatItem
                            key={stat.title || index}
                            end={stat.end}
                            suffix={stat.suffix}
                            title={stat.title}
                            description={stat.description}
                            duration={duration}
                            index={index}
                            active={isVisible}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default EventDecorRealExperience;
