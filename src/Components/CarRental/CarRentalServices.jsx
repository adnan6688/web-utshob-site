
import React, { useEffect, useRef, useState } from "react";
import { FaCarSide, FaBusSimple } from "react-icons/fa6";
import { MdPhotoCamera } from "react-icons/md";
import "./CarRentalServices.css";

// Default Services Data
const defaultRentalServices = [
    {
        id: "wedding-car",
        serviceGroup: "Wedding · Family · Guests",
        title: "Wedding Car Rental",
        description:
            "Arrange a Groom's Car, bride and family transportation or complete wedding guest transport.",
        exploreItems: [
            "Groom's Car",
            "Decorated Wedding Car",
            "Sedan",
            "Luxury Car",
            "Noah / HiAce",
            "Bus / Minibus",
        ],
        footerText:
            "Define each Wedding, Holud or Reception transport requirement and compare partner quotations.",
        links: [
            { label: "Explore Wedding Car Rental", href: "car-rental/decoratore-car-rental" },
            { label: "Explore Decorated Wedding Car", href: "car-rental/decoratore-car-rental" },
        ],
        icon: "car",
        headerColor: "bg-[#FFF0F5]",
    },
    {
        id: "sedan-car",
        serviceGroup: "Driver Included",
        title: "Sedan Car Rental",
        description:
            "Request an Axio, Premio or flexible Sedan requirement for weddings, family or corporate trips.",
        exploreItems: [
            "Axio Car Rental",
            "Premio Car Rental",
            "Flexible Sedan Requirement",
        ],
        links: [
            { label: "Explore Sedan Car Rental", href: "/car-rental/sedan/" },
        ],
        icon: "car",
        headerColor: "bg-[#EAF7FF]",
    },
    {
        id: "microbus",
        serviceGroup: "Group Transport",
        title: "Microbus Rental",
        description:
            "Compare Noah and HiAce based on passenger count, luggage, route and actual vehicle capacity.",
        exploreItems: [
            "Noah Car Rental",
            "HiAce Car Rental",
            "Wedding guests",
            "Family trips",
            "Tours",
            "Corporate transport",
        ],
        links: [
            { label: "Explore Microbus Rental", href: "#explore" },
        ],
        icon: "bus",
        headerColor: "bg-[#FFF0F5]",
    },
    {
        id: "noah-hiace",
        serviceGroup: "Group Transport",
        title: "Noah & HiAce Rental",
        description:
            "Choose Noah for smaller groups or HiAce where group or capacity requirements are larger.",
        exploreItems: [],
        links: [
            { label: "Explore Noah Car Rental", href: "car-rental/noah-rental" },
            { label: "Explore HiAce Car Rental", href: "car-rental/micro-bus-rental" },
        ],
        icon: "bus",
        headerColor: "bg-[#EAF7FF]",
    },
    {
        id: "bus-minibus",
        serviceGroup: "Group Transport",
        title: "Bus & Minibus Rental",
        suitableFor: "Suitable for:",
        exploreItems: [
            "Wedding guest transportation",
            "Tours and picnics",
            "Corporate transport",
            "Multiple pickup points",
            "Outstation requirements",
            "Larger groups",
        ],
        links: [
            { label: "Explore Bus & Minibus Rental", href: "car-rental/minibus-rental" },
        ],
        icon: "bus",
        headerColor: "bg-[#FFF0F5]",
    },
    {
        id: "luxury-car",
        serviceGroup: "Driver Included",
        title: "Luxury Car Rental",
        description:
            "Request BMW, Mercedes-Benz, Prado or a flexible Luxury Car requirement.",
        exploreItems: [],
        links: [
            { label: "Explore Luxury Car Rental", href: "/car-rental/luxury/" },
        ],
        icon: "car",
        headerColor: "bg-[#EAF7FF]",
    },
];

export default function CarRentalServices({
    services = defaultRentalServices,
    title = "Car Rental Services for Different Travel and Event Needs",
    subtitle = "From one Sedan to multiple wedding or event vehicles, explore car rental options based on the trip you actually need.",
}) {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef(null);

    const rentalServices = Array.isArray(services)
        ? services
        : defaultRentalServices;

    // Scroll Animation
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
                threshold: 0.1,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`rental-services-section w-full ${visible ? "is-visible" : ""
                }`}
        >
            <div>
                {/* Section Header */}
                <div className="rental-services-heading mb-6">
                    {title && (
                        <h2 className="mb-2 text-2xl font-bold leading-normal text-[#171B20] sm:text-[24px]">
                            {title}
                        </h2>
                    )}

                    {subtitle && (
                        <p className="text-[14px] leading-[18px] text-[#59606C] sm:text-[13px]">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-3.5">
                    {rentalServices.map((service, index) => {
                        const IconComponent =
                            service.icon === "bus"
                                ? FaBusSimple
                                : service.icon === "camera"
                                    ? MdPhotoCamera
                                    : FaCarSide;

                        return (
                            <article
                                key={service.id || index}
                                style={{
                                    "--card-delay": `${index * 80}ms`,
                                }}
                                className="rental-service-card flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#E2E6EB] bg-white"
                            >
                                {/* Card Header */}
                                <div
                                    className={`flex min-h-[48px] items-center gap-2.5 px-3 py-2 ${service.headerColor || "bg-[#FFF0F5]"
                                        }`}
                                >
                                    <div className="rental-service-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E92D79] text-white">
                                        <IconComponent className="text-base" />
                                    </div>

                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-[14px] font-bold uppercase leading-4 text-[#D61F68]">
                                            SERVICE GROUP
                                        </span>

                                        <span className="text-sm leading-4 text-[#586070]">
                                            {service.serviceGroup}
                                        </span>
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="flex flex-1 flex-col p-3 sm:p-4">
                                    <h3 className="mb-2 text-base font-bold leading-6 text-[#171B20] sm:text-lg">
                                        {service.title}
                                    </h3>

                                    {/* Description */}
                                    {service.description && (
                                        <p className="mb-3 text-[13px] leading-5 text-[#59606C] sm:text-sm">
                                            {service.description}
                                        </p>
                                    )}

                                    {/* Suitable For */}
                                    {service.suitableFor && (
                                        <p className="mb-2 text-[13px] font-semibold leading-5 text-[#59606C] sm:text-sm">
                                            {service.suitableFor}
                                        </p>
                                    )}

                                    {/* Explore Items */}
                                    {service.exploreItems?.length > 0 && (
                                        <div className="mb-3">
                                            <p className="mb-2 text-sm font-bold leading-5 text-[#171B20]">
                                                Explore:
                                            </p>

                                            <ul className="space-y-1">
                                                {service.exploreItems.map(
                                                    (item, itemIndex) => (
                                                        <li
                                                            key={`${item}-${itemIndex}`}
                                                            className="text-[13px] leading-5 text-[#59606C] sm:text-sm"
                                                        >
                                                            {item}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Footer Text */}
                                    {service.footerText && (
                                        <p className="mb-3 text-sm leading-5 text-[#59606C] sm:text-[13px]">
                                            {service.footerText}
                                        </p>
                                    )}

                                    {/* Dynamic Links */}
                                    {(
                                        <div className="mt-auto flex flex-wrap gap-x-1.5 gap-y-1 pt-2">
                                            {service.links.map(
                                                (link, linkIndex) => (
                                                    <React.Fragment
                                                        key={`${link.label}-${linkIndex}`}
                                                    >
                                                        <a
                                                            href={link.href}
                                                            className="text-sm font-semibold leading-5 text-[#D61F68] hover:underline sm:text-[13px]"
                                                        >
                                                            {link.label}
                                                        </a>

                                                        {linkIndex <
                                                            service.links.length -
                                                            1 && (
                                                                <span className="text-sm text-[#D61F68]">
                                                                    ·
                                                                </span>
                                                            )}
                                                    </React.Fragment>
                                                )
                                            )}
                                        </div>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
