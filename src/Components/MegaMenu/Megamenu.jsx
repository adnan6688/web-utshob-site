
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
    FiChevronLeft,
    FiChevronRight,
    FiX,
} from "react-icons/fi";

const CATEGORY_TO_ROUTE = {
    "Event Decoration": "/event-decoration",
    "Photography & Videography": "/photography-videography",
    "Car Rental": "/wedding-car-rental",
    "Palki, Rides & Bands": "/rides-band-party",
    "Sound & Lighting": "/sound-lighting",
    "Cake": "/cake",
    "Event Rental & Support": "/event-rental-support",
};

const SERVICE_TO_ROUTE = {
    "Wedding Stage Decoration": "/event-decoration-wedding-stage",
    "Holud Stage Decoration": "/event-decoration-holud-stage",
    "Birthday Decoration": "/event-decoration-birthday",
    "Basor Ghor Decoration": "/event-decoration-basor-ghor",
    "Wedding Car Decoration": "/event-decoration-wedding-car",
    "Photo Booth Rental": "/event-decoration-photo-booth",
    "360 Photo Booth Rental": "/event-decoration-360-photo-booth",
    "Wedding Gate Decoration": "/event-decoration-wedding-gate",
    "Wedding Walkway Decoration": "/event-decoration-wedding-walkway",
    "Head Table Decoration": "/event-decoration-head-table",
    "Mehendi Stage Decoration": "/event-decoration-mehendi-stage",
    "Kunjo Decoration": "/event-decoration-kunjo",

    "Wedding Photography": "/wedding-photography",
    "Wedding Videography": "/wedding-videography",
    "Pre-Wedding Photography": "/pre-wedding-photography",
    "Cinematic Wedding Film": "/cinematic-wedding-film",
    "Birthday Photography": "/birthday-photography",
    "Event Photography": "/event-photography",

    "Wedding Car Rental": "/wedding-car-rental",
    "Micro Bus Rental": "/micro-bus-rental",
    "Noah Rental": "/noah-rental",
    "Decorated Wedding Car": "/decoratore-car-rental",
    "Sedan Car Rental": "/sedan-car-rental",
    "Bus Rental": "/bus-rental",

    "DJ Party": "/dj-party",
    "Live Band": "/live-band",
    "Sound System": "/sound-system",
    "Stage Performance": "/stage-performance",

    "Wedding Cake": "/wedding-cake",
    "Birthday Cake": "/birthday-cake",
    "Custom Theme Cake": "/custom-theme-cake",
    "Anniversary Cake": "/anniversary-cake",

    "Chair Rental": "/chair-rental",
    "Table Rental": "/table-rental",
    "Lighting Rental": "/lighting-rental",
    "Sound System Rental": "/sound-system-rental",
    "Event Equipment": "/event-equipment",
    "Stage Setup": "/stage-setup",
};

const EVENT_SERVICES = {
    "Event Decoration": [
        { name: "Wedding Stage Decoration" },
        { name: "Holud Stage Decoration" },
        { name: "Birthday Decoration" },
        { name: "Basor Ghor Decoration" },
        { name: "Wedding Car Decoration" },
        { name: "Photo Booth Rental" },
        { name: "360 Photo Booth Rental" },
        { name: "Wedding Gate Decoration" },
        { name: "Wedding Walkway Decoration" },
        { name: "Head Table Decoration" },
        { name: "Mehendi Stage Decoration" },
        { name: "Kunjo Decoration" },
    ],

    "Photography & Videography": [
        { name: "Wedding Shoot" },
        {
            name: "Wedding Photography",
            children: [
                { name: "Wedding Photography" },
            ],
        },
        { name: "Wedding Videography" },
        { name: "Wedding Photo & Video Package" },
        { name: "Pre-Wedding Photography" },
        { name: "Post-Wedding Shoot" },
        { name: "Cinematic Wedding Film" },
        { name: "Engagement Photography" },
        { name: "Baby & Kids" },
        { name: "Newborn Photoshoot" },
        { name: "Kids Photoshoot" },
        { name: "Product Photography" },
        { name: "Birthday Photoshoot" },
        { name: "Corporate Photography" },
        { name: "Lifestyle Photography" },
    ],

    "Car Rental": [
        {
            name: "Wedding Car Rental",
            children: [
                { name: "Decorated Wedding Car" },
            ],
        },
        { name: "Bus Rental", children: [{ name: "Noah Rental" } , {name : "Micro Bus Rental"}] },
    ],

    // "Palki, Rides & Bands": [
    //     { name: "Horse Carriage Rental" },
    //     { name: "Band Party" },
    //     { name: "Palki Rental" },
    //     { name: "Horse Rental" },

    // ],

    // "Sound & Lighting": [
    //     { name: "Sound System" },
    //     { name: "Stage Lighting" },
    //     { name: "Event Lighting" },
    // ],

    // "Cake": [
    //     { name: "Wedding Cake" },
    //     { name: "Birthday Cake" },
    //     { name: "Custom Theme Cake" },
    //     { name: "Anniversary Cake" },
    // ],

    // "Event Rental & Support": [
    //     { name: "Chair Rental" },
    //     { name: "Table Rental" },
    //     { name: "Lighting Rental" },
    //     { name: "Sound System Rental" },
    //     { name: "Event Equipment" },
    //     { name: "Stage Setup" },
    // ],
};

export default function Megamenu({
    setMegaMenuOpen,
    eventServicesRef,
    scroll,
    mobile = false,
    onCloseMenu,
    selectedCategory,
    setSelectedCategory,
}) {
    const navigate = useNavigate();

    const categories = Object.keys(EVENT_SERVICES);

    const [selectedService, setSelectedService] = useState(
        "Wedding Stage Decoration"
    );

    const [mobileStep, setMobileStep] = useState("categories");

    const activeCategory =
        selectedCategory || "Event Decoration";

    const activeServices =
        EVENT_SERVICES[activeCategory] || [];

    const activeService =
        activeServices.find(
            (service) => service.name === selectedService
        ) || activeServices[0];

    const childServices = activeService?.children || [];

    // When category changes, select its first service.
    const handleCategoryHover = (category) => {
        setSelectedCategory?.(category);

        const firstService = EVENT_SERVICES[category]?.[0];

        setSelectedService(firstService?.name || "");
    };

    const handleServiceHover = (service) => {
        setSelectedService(service.name);
    };

    const handleNavigate = (name, category) => {
        setMegaMenuOpen?.(false);
        onCloseMenu?.();

        const route = SERVICE_TO_ROUTE[name];

        if (route) {
            navigate(route);
            return;
        }

        const categoryRoute = CATEGORY_TO_ROUTE[category];

        if (categoryRoute) {
            navigate(categoryRoute);
            return;
        }

        if (scroll && eventServicesRef) {
            scroll(eventServicesRef);
        }
    };

    const closeMenu = () => {
        setMegaMenuOpen?.(false);
        onCloseMenu?.();
    };

    // Mobile reset
    useEffect(() => {
        if (mobile) {
            setMobileStep("categories");
            setSelectedCategory?.("Event Decoration");
            setSelectedService("Wedding Stage Decoration");
        }
    }, [mobile, setSelectedCategory]);

    // Select category on mobile
    const handleMobileCategory = (category) => {
        handleCategoryHover(category);
        setMobileStep("services");
    };

    // Select service on mobile
    const handleMobileService = (service) => {
        handleServiceHover(service);

        if (service.children?.length) {
            setMobileStep("children");
        } else {
            handleNavigate(service.name, activeCategory);
        }
    };

    // Mobile child click
    const handleMobileChild = (child) => {
        handleNavigate(child.name, activeCategory);
    };

    // Reusable service button
    const renderServiceButton = (
        service,
        active,
        onHover,
        onClick
    ) => (
        <button
            key={service.name}
            type="button"
            onMouseEnter={onHover}
            onFocus={onHover}
            onClick={onClick}
            className={`group flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-3 text-left text-[13px] font-semibold transition-all duration-200 ${active
                    ? "border-[#E62E77] bg-[#FFF1F6] text-[#E62E77]"
                    : "border-[#C7CAD1] bg-white text-[#111318] hover:border-[#E62E77] hover:bg-[#FFF1F6] hover:text-[#E62E77]"
                }`}
        >
            <span>{service.name}</span>

            {service.children?.length > 0 && (
                <FiChevronRight
                    size={15}
                    className="shrink-0 text-[#E62E77] transition-transform duration-200 group-hover:translate-x-1"
                />
            )}
        </button>
    );

    // =========================
    // MOBILE MEGA MENU
    // =========================

    if (mobile) {
        return (
            <div className="w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_12px_24px_rgba(17,19,24,0.08)]">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#E2E6EB] px-4 py-3">

                    <div className="flex items-center gap-2">

                        {mobileStep !== "categories" && (
                            <button
                                type="button"
                                onClick={() =>
                                    setMobileStep(
                                        mobileStep === "children"
                                            ? "services"
                                            : "categories"
                                    )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF1F6] text-[#E62E77]"
                                aria-label="Go back"
                            >
                                <FiChevronLeft size={18} />
                            </button>
                        )}

                        <div>
                            <h3 className="text-sm font-bold text-[#E62E77]">
                                {mobileStep === "categories"
                                    ? "Event Categories"
                                    : mobileStep === "services"
                                        ? activeCategory
                                        : activeService?.name}
                            </h3>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={closeMenu}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-[#59606C] hover:border-[#E62E77] hover:text-[#E62E77]"
                        aria-label="Close menu"
                    >
                        <FiX size={18} />
                    </button>

                </div>

                <div className="max-h-[65vh] overflow-y-auto p-3">

                    {/* Category List */}
                    {mobileStep === "categories" && (
                        <div className="flex flex-col gap-2">

                            {categories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() =>
                                        handleMobileCategory(category)
                                    }
                                    className={`flex items-center justify-between rounded-xl border px-3 py-3 text-left text-sm font-medium transition ${activeCategory === category
                                            ? "border-[#E62E77] bg-[#FFF1F6] text-[#E62E77]"
                                            : "border-[#E5E7EB] text-[#111318]"
                                        }`}
                                >
                                    {category}
                                    <FiChevronRight size={16} />
                                </button>
                            ))}

                        </div>
                    )}

                    {/* Service List */}
                    {mobileStep === "services" && (
                        <div className="flex flex-col gap-2">

                            {activeServices.map((service) => (
                                <button
                                    key={service.name}
                                    type="button"
                                    onClick={() =>
                                        handleMobileService(service)
                                    }
                                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] px-3 py-3 text-left text-sm font-medium text-[#111318] hover:border-[#E62E77] hover:bg-[#FFF1F6] hover:text-[#E62E77]"
                                >
                                    {service.name}

                                    <FiChevronRight
                                        size={16}
                                        className="text-[#E62E77]"
                                    />
                                </button>
                            ))}

                        </div>
                    )}

                    {/* Child Service List */}
                    {mobileStep === "children" && (
                        <div className="flex flex-col gap-2">

                            {childServices.map((child) => (
                                <button
                                    key={child.name}
                                    type="button"
                                    onClick={() =>
                                        handleMobileChild(child)
                                    }
                                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#FFFAFC] px-3 py-3 text-left text-sm font-medium text-[#111318] hover:border-[#E62E77] hover:bg-[#FFF1F6] hover:text-[#E62E77]"
                                >
                                    {child.name}
                                    <FiChevronRight
                                        size={16}
                                        className="text-[#E62E77]"
                                    />
                                </button>
                            ))}

                        </div>
                    )}

                </div>
            </div>
        );
    }

    // =========================
    // DESKTOP MEGA MENU
    // =========================

    return (
        <div className="grid min-h-[320px] w-full grid-cols-[25%_37.5%_37.5%] overflow-hidden rounded-2xl">

            {/* LEVEL 1: CATEGORY */}
            <div className="flex flex-col gap-y-2 border-r border-[#E2E6EB] bg-[#F3F4F6] p-5">

                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#E62E77]">
                    Event Services
                </h3>

                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        onMouseEnter={() =>
                            handleCategoryHover(category)
                        }
                        onFocus={() =>
                            handleCategoryHover(category)
                        }
                        onClick={() =>
                            handleCategoryHover(category)
                        }
                        className={`flex items-center justify-between gap-2 rounded-lg border p-3 text-left text-[12px] font-medium transition-all duration-200 ${activeCategory === category
                                ? "border-[#E62E77] bg-[#E62E77] text-white shadow-sm"
                                : "border-[#C7CAD1] bg-white text-[#111318] hover:border-[#E62E77] hover:bg-[#FFF1F6] hover:text-[#E62E77]"
                            }`}
                    >
                        <span>{category}</span>

                        <FiChevronRight size={15} />
                    </button>
                ))}

            </div>

            {/* LEVEL 2: SERVICES */}
            <div className="border-r border-[#E2E6EB] bg-white px-5 py-6">

                <div className="mb-5">

                    <h3 className="text-lg font-bold text-[#111318]">
                        {activeCategory}
                    </h3>

                    <p className="mt-1 text-xs text-[#59606C]">
                        Explore {activeCategory.toLowerCase()} services.
                    </p>

                </div>

                <div className="flex max-h-[420px] flex-col gap-2 overflow-y-auto pr-1">

                    {activeServices.map((service) =>
                        renderServiceButton(
                            service,
                            activeService?.name === service.name,
                            () => handleServiceHover(service),
                            () => {
                                if (service.children?.length) {
                                    handleServiceHover(service);
                                } else {
                                    handleNavigate(
                                        service.name,
                                        activeCategory
                                    );
                                }
                            }
                        )
                    )}

                </div>
            </div>

            {/* LEVEL 3: CHILD SERVICES */}
            <div className="bg-white px-5 py-6">

                <div className="mb-5">

                    <h3 className="text-lg font-bold text-[#111318]">
                        {activeService?.name || "Child Services"}
                    </h3>

                    <p className="mt-1 text-xs text-[#59606C]">
                        {childServices.length > 0
                            ? "Explore available child services."
                            : "No child services available."}
                    </p>

                </div>

                {childServices.length > 0 ? (
                    <div className="flex max-h-[420px] flex-col gap-2 overflow-y-auto pr-1">

                        {childServices.map((child) => (
                            <button
                                key={child.name}
                                type="button"
                                onClick={() =>
                                    handleNavigate(
                                        child.name,
                                        activeCategory
                                    )
                                }
                                className="group flex items-center justify-between gap-2 rounded-lg border border-[#C7CAD1] bg-white px-3 py-3 text-left text-[13px] font-semibold text-[#111318] transition-all duration-200 hover:border-[#E62E77] hover:bg-[#FFF1F6] hover:text-[#E62E77]"
                            >
                                <span>{child.name}</span>

                                <FiChevronRight
                                    size={15}
                                    className="shrink-0 text-[#E62E77] transition-transform group-hover:translate-x-1"
                                />
                            </button>
                        ))}

                    </div>
                ) : (
                    <div className="flex min-h-[150px] items-center justify-center rounded-xl border border-dashed border-[#E5E7EB] bg-[#FAFAFA] p-4 text-center">
                        <p className="text-xs text-[#9CA3AF]">
                            Hover over a service with child services to explore more.
                        </p>
                    </div>
                )}

            </div>

        </div>
    );
}
