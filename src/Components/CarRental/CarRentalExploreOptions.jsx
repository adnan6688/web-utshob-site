import React, { useState } from "react";
import {
    Car,
    Heart,
    Sparkles,
    Bus,
    ShieldCheck,
    Image as ImageIcon,
    ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router";
import AuthHooks from "../Shared/Hook/AuthHooks";
import Button from "../Shared/Button";
import "./CarRentalExploreOptions.css";

const defaultVehicleCategories = [
    {
        id: "sedan",
        name: "Sedan",
        description: "Personal, family or small-group trips.",
        image: "/images/car/axio.webp",
        alt: "Sedan car rental in Bangladesh",
        icon: Car,
        bg: "bg-[#FFF1F6]",
        link: "/car-rental/sedan/",
    },
    {
        id: "wedding-car",
        name: "Wedding / Groom's Car",
        description: "Transport for the groom or wedding party.",
        image: "/images/car/decorated-sedan-car.webp",
        alt: "Groom's wedding car",
        icon: Heart,
        bg: "bg-[#EDF8FF]",
        link: '/car-rental/wedding/',
    },
    {
        id: "decorated-wedding-car",
        name: "Decorated Wedding Car",
        description: "Vehicle and decoration requirement together.",
        image: "/images/car/decorated-luxury-wedding-car.webp",
        alt: "Decorated wedding car",
        icon: Sparkles,
        bg: "bg-[#FFF1F6]",
        link: "/car-rental/decoratore-car-rental",
    },
    {
        id: "noah",
        name: "Noah",
        description: "Family, guests or smaller groups.",
        image: "/images/car/noah.webp",
        alt: "Toyota Noah rental vehicle",
        icon: Car,
        bg: "bg-[#EDF8FF]",
        link: "/car-rental/noah-rental",
    },
    {
        id: "hiace",
        name: "HiAce",
        description: "Larger families, teams and groups.",
        image: "/images/car/hiace.webp",
        alt: "Toyota HiAce rental vehicle",
        icon: Car,
        bg: "bg-[#FFF1F6]",
        link: "/car-rental/micro-bus-rental",
    },
    {
        id: "minibus",
        name: "Minibus",
        description: "Group and event transport.",
        image: "/images/minibus/minibusRental.webp",
        alt: "Minibus rental for group transportation",
        icon: Bus,
        bg: "bg-[#EDF8FF]",
        link: "/car-rental/minibus-rental",
    },
    {
        id: "coaster",
        name: "Coaster",
        description: "Specify a Coaster-type vehicle and capacity.",
        image: "/images/minibus/coaster.webp",
        alt: "Coaster rental vehicle",
        icon: Bus,
        bg: "bg-[#FFF1F6]",
        link: '/car-rental/minibus-rental',
    },
    {
        id: "bus",
        name: "Bus",
        description: "Guest and large-group transportation.",
        image: "/images/minibus/bus.webp",
        alt: "Bus rental for event transportation",
        icon: Bus,
        bg: "bg-[#EDF8FF]",
        link: "/car-rental/minibus-rental",
    },
    {
        id: "luxury",
        name: "Luxury Car",
        description: "VIP, wedding or special travel.",
        image: "/images/car/bmw.webp",
        alt: "Luxury car rental",
        icon: Car,
        bg: "bg-[#FFF1F6]",
        link: "/car-rental/luxury/",
    },
];

export default function CarRentalExploreOptions({
    categories = defaultVehicleCategories,
    title = "Explore Car Rental Options Before You Submit Your Requirement",
    subtitle = "Selected real or representative category-level images help you understand the types of vehicles you may request. Exact vehicle availability for a date or trip depends on the partner.",
}) {
    const [activeCategory, setActiveCategory] = useState(null);
    const { serviceCarOptionsRef } = AuthHooks();

    const vehicleCategories = Array.isArray(categories)
        ? categories
        : defaultVehicleCategories;

    return (
        <section
            ref={serviceCarOptionsRef}
            id="service-car-options"
            className="car-explore-section w-full bg-white text-[#111318]"
        >
            {/* Section Header */}
            <div className="car-explore-heading mb-5 sm:mb-6">
                <span className="mb-2 block text-[12px] font-bold uppercase tracking-wide text-[#D61F68] sm:text-[13px]">
                    VEHICLE OPTIONS & PROOF
                </span>

                <h2 className="mb-2 text-xl font-bold leading-tight text-[#111318] sm:text-3xl">
                    {title}
                </h2>

                <p className="max-w-4xl text-[13px] leading-relaxed text-[#5E6878] sm:text-sm">
                    {subtitle}
                </p>
            </div>

            {/* Vehicle Category Grid */}
            <div className="car-explore-grid mb-5 sm:mb-6">
                {vehicleCategories.map((item, index) => {
                    const Icon = item.icon || Car;
                    const isActive = activeCategory === item.id;

                    const cardContent = (
                        <>
                            {/* Vehicle Image */}
                            <div className="car-explore-image">
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.alt || item.name}
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-[#D61F68]">
                                        <Icon size={30} />
                                    </div>
                                )}
                            </div>

                            {/* Vehicle Information */}
                            <div className="car-explore-card-content">
                                <h3>{item.name}</h3>

                                <p>{item.description}</p>

                               
                            </div>
                        </>
                    );

                    const cardClassName = `
                        car-explore-card
                        ${item.bg || "bg-[#FFF1F6]"}
                        ${isActive ? "car-explore-card-active" : ""}
                        ${item.link ? "car-explore-card-clickable" : ""}
                    `;

                    return item.link ? (
                        <Link
                            key={item.id || index}
                            to={item.link}
                            onClick={() => setActiveCategory(item.id)}
                            className={cardClassName}
                            style={{ "--card-index": index }}
                        >
                            {cardContent}
                        </Link>
                    ) : (
                        <article
                            key={item.id || index}
                            className={cardClassName}
                            style={{ "--card-index": index }}
                        >
                            {cardContent}
                        </article>
                    );
                })}
            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">

                {/* Website Image Rule */}
                <div className="car-explore-info-card bg-[#FFF1F6]">
                    <div>
                        <div className="mb-3 flex items-start gap-3">
                            <div className="car-explore-info-icon">
                                <ImageIcon size={16} />
                            </div>

                            <div>
                                <span className="car-explore-info-label">
                                    WEBSITE IMAGE RULE
                                </span>

                                <h3>
                                    Representative on the Website
                                </h3>
                            </div>
                        </div>

                        <p>
                            A category image must not be presented as “this
                            exact car is available” unless it is the actual
                            vehicle proposed for that requirement.
                        </p>
                    </div>

                    <span className="car-explore-info-footer">
                        Shows vehicle type · Does not promise exact availability
                    </span>
                </div>

                {/* Partner Bid Proof */}
                <div className="car-explore-info-card bg-[#EDF8FF]">
                    <div>
                        <div className="mb-3 flex items-start gap-3">
                            <div className="car-explore-info-icon">
                                <ShieldCheck size={16} />
                            </div>

                            <div>
                                <span className="car-explore-info-label">
                                    PARTNER BID PROOF
                                </span>

                                <h3>
                                    Review the Actual Proposed Vehicle
                                </h3>
                            </div>
                        </div>

                        <p>
                            Before confirming, review the actual vehicle
                            proposed by the partner in the Utshob app.
                        </p>
                    </div>

                    <span className="car-explore-info-footer">
                        Actual vehicle · Model · Exterior/interior photos ·
                        Capacity · Quotation
                    </span>
                </div>
            </div>

            {/* Bottom Notice */}
            <p className="car-explore-bottom-note">
                Images explain the category. The partner's actual proposal is
                the decision proof.
            </p>

            {/* CTA */}
            <div className="mt-5 sm:mt-6">
                <Button
                    href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl bg-[#D61F68] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#BD1859] sm:w-fit"
                >
                    Find Available Car Options in the App
                </Button>
            </div>
        </section>
    );
}