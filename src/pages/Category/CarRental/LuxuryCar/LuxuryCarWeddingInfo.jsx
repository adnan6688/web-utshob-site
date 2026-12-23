
import { ArrowRight } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const defaultContent = {
    title: "Luxury Car for Wedding",

    subtitle: "Use a Luxury Car for:",

    useCases: [
        "Groom's Car",
        "Bride transportation",
        "Wedding arrival / departure",
        "Special wedding transport",
    ],

    exploreTitle: "Explore the broader offering and car decoration options:",

    links: [
        {
            label: "Explore Wedding Car Rental",
            href: "/car-rental/wedding/",
        },
        {
            label: "Explore Decorated Wedding Car",
            href: "/car-rental/decoratore-car-rental",
        },
    ],
};

export default function LuxuryCarWeddingInfo({
    content = {},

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
            {
                threshold: 0.12,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={``}
        >
            <div className="">

                {/* Heading */}
                {data.title && (
                    <h2
                        className={`text-xl font-bold leading-tight text-[#202536] transition-all duration-700 ease-out sm:text-3xl ${visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-4 opacity-0"
                            } ${styles.title || ""}`}
                    >
                        {data.title}
                    </h2>
                )}

                {/* Subtitle */}
                {data.subtitle && (
                    <p
                        className={`mb-[9px] mt-[10px] text-sm sm:text-[17px] leading-normal text-[#747B87] transition-all duration-700 ease-out ${visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-4 opacity-0"
                            } ${styles.subtitle || ""}`}
                        style={{ transitionDelay: "100ms" }}
                    >
                        {data.subtitle}
                    </p>
                )}

                {/* Use Cases */}
                {data.useCases?.length > 0 && (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">

                        {data.useCases.map((item, index) => (
                            <div
                                key={`${item}-${index}`}
                                className={`flex min-h-[43px] items-center gap-2.5 rounded-lg bg-[#F3F4F6] px-3 py-3.5 text-sm font-semibold leading-[1.4] text-[#202937] opacity-0 transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-[#FFF1F6] hover:shadow-[0_5px_16px_rgba(204,1,102,0.07)] sm:text-[16px] ${visible
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-5"
                                    } ${styles.useCase || ""}`}
                                style={{
                                    transitionDelay: `${150 + index * 120}ms`,
                                }}
                            >
                                <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#E62E77] transition-transform duration-300 group-hover:scale-125" />

                                <span>{item}</span>
                            </div>
                        ))}

                    </div>
                )}

                {/* Explore Links */}
                {(data.exploreTitle || data.links?.length > 0) && (
                    <div
                        className={`mt-[19px] transition-all duration-700 ease-out ${visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-4 opacity-0"
                            } ${styles.explore || ""}`}
                        style={{ transitionDelay: "450ms" }}
                    >

                        {data.exploreTitle && (
                            <p className="mb-[9px] text-sm sm:text-[17px] leading-[1.5] text-[#59606C]">
                                {data.exploreTitle}
                            </p>
                        )}

                        {data.links?.length > 0 && (
                            <div className="flex flex-col items-start gap-[7px]">

                                {data.links.map((link, index) => (
                                    <a
                                        key={`${link.label}-${index}`}
                                        href={link.href}
                                        className="inline-flex -translate-x-2 items-center text-sm : text-[17px] font-medium leading-[1.5] text-[#D91A65] opacity-0 transition-all duration-500 ease-out hover:text-[#E62E77]"
                                        style={{
                                            transitionDelay: `${550 + index * 130}ms`,
                                            ...(visible
                                                ? {
                                                    opacity: 1,
                                                    transform: "translateX(0)",
                                                }
                                                : {}),
                                        }}
                                    >
                                        {link.label}

                                        <ArrowRight
                                            size={20}
                                            strokeWidth={1.8}
                                            className="ml-1 transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </a>
                                ))}

                            </div>
                        )}

                    </div>
                )}

            </div>
        </section>
    );
}
