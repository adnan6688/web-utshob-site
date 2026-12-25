import React from "react";
import { FiArrowRight } from "react-icons/fi";

const defaultContent = {
    title: "Related Car Rental Services",
    subtitle: "",
    column: 3,
    links: [
        {
            label: "HiAce Car Rental",
            href: "/car-rental/micro-bus-rental",
        },
        {
            label: "Noah Car Rental",
            href: "/car-rental/noah-rental",
        },
        {
            label: "Wedding Car Rental",
            href: "/car-rental/decoratore-car-rental",
        },
        {
            label: "All Car Rental",
            href: "/car-rental",
        },
    ],
};

const columnClasses = {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
};

export default function RelatedServices({
    content = {},
    className = "",
    styles = {},
}) {
    const data = {
        ...defaultContent,
        ...content,
    };

    return (
        <section
            className={`related-services-section w-full bg-[#F5F6F7] py-5 sm:py-6 ${className}`}
        >
            <div className="w-full">
                {data.title && (
                    <h2
                        className={`mb-3 text-xl font-bold leading-relaxed text-[#202536] sm:text-2xl lg:text-3xl ${
                            styles.title || ""
                        }`}
                    >
                        {data.title}
                    </h2>
                )}

                {data.subtitle && (
                    <p className="mb-4 text-sm leading-relaxed text-[#596477] sm:text-base">
                        {data.subtitle}
                    </p>
                )}

                <div
                    className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-3 ${
                        columnClasses[data.column] || "lg:grid-cols-3"
                    }`}
                >
                    {data.links?.map((link, index) => (
                        <a
                            key={link.href || index}
                            href={link.href}
                            className={`related-service-link group flex min-h-[52px] w-full items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 transition-all duration-200 hover:border-[#F3B5D1] hover:shadow-sm sm:px-4 ${
                                styles.link || ""
                            }`}
                        >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0F6] text-[#CC0166] transition-colors duration-200 group-hover:bg-[#CC0166] group-hover:text-white">
                                <FiArrowRight size={15} />
                            </span>

                            <span className="text-sm font-semibold text-[#202536]">
                                {link.label}
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}