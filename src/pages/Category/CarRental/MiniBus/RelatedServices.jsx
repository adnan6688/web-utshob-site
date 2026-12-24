
import React from "react";
import { FiArrowRight } from "react-icons/fi";

const defaultContent = {
    title: "Related Car Rental Services",

    subtitle: "",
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
            className={`related-services-section w-full bg-white ${className}`}
        >
            <div className="w-full">

                {/* Heading */}
                {data.title && (
                    <h2
                        className={`mb-2 text-xl font-bold leading-relaxed text-[#202536] sm:text-2xl lg:text-3xl ${styles.title || ""
                            }`}
                    >
                        {data.title}
                    </h2>
                )}


                {/* Heading */}
                {data.subtitle && (
                    <h2
                        className={`mb-3 text-sm  leading-relaxed text-[#596477] sm:text-base `}
                    >
                        {data.subtitle}
                    </h2>
                )}

                {/* Related Links */}
                <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">

                    {data.links?.map((link, index) => (
                        <a
                            key={link.href || index}
                            href={link.href}
                            className={`related-service-link group inline-flex w-fit items-center gap-1 border-b border-[#CC0166]  text-sm font-medium text-[#CC0166] ${styles.link || ""
                                }`}
                        >
                            <span className="text-[17px]">
                                {link.label}
                            </span>

                            <FiArrowRight
                                className="related-service-arrow shrink-0"
                                size={15}
                            />
                        </a>
                    ))}

                </div>
            </div>
        </section>
    );
}
