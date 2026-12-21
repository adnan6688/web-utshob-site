
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import {
    FaChevronLeft,
    FaChevronRight,
    FaXmark,
    FaCamera,
    FaTruck,
    FaLayerGroup,
    FaArrowUpRightFromSquare,
    FaArrowRight,
    FaWandMagicSparkles,
    FaCircleCheck,
    FaGrip,
} from "react-icons/fa6";

// ==========================================
// CATEGORY ROUTES
// ==========================================

const CATEGORY_TO_ROUTE = {
    "Event Decoration": "/event-decoration",
    "Photography & Videography": "/photography-videography",
    "Car Rental": "/wedding-car-rental",
};

// ==========================================
// SERVICE ROUTES
// ==========================================

const SERVICE_TO_ROUTE = {
    // Event Decoration
    "Wedding Stage Decoration": "/event-decoration-wedding-stage",

    // Photography
    "Wedding Photography": "/wedding-photography",

    // Car Rental
    "Wedding Car Rental": "/wedding-car-rental",
    "Micro Bus Rental": "/micro-bus-rental",
    "Noah Rental": "/noah-rental",
    "Decorated Wedding Car": "/decoratore-car-rental",
    "Bus Rental": "/bus-rental",
};

// ==========================================
// ACTIVE EVENT SERVICES ONLY
// ==========================================

const EVENT_SERVICES = {
    "Event Decoration": [
        {
            name: "Wedding Stage Decoration",
            children: [
                { name: "Wedding Stage Decoration" },
            ],
        },
    ],

    "Photography & Videography": [
        {
            name: "Wedding Shoot",
            children: [
                { name: "Wedding Shoot" },
            ],
        },
        {
            name: "Wedding Photography",
            children: [
                { name: "Wedding Photography" },
            ],
        },
    ],

    "Car Rental": [
        {
            name: "Wedding Car Rental",
            children: [
                { name: "Decorated Wedding Car" },
            ],
        },
        {
            name: "Bus Rental",
            children: [
                { name: "Noah Rental" },
                { name: "Micro Bus Rental" },
            ],
        },
    ],
};

// ==========================================
// CATEGORY CONFIG
// ==========================================

const CATEGORY_CONFIG = {
    "Event Decoration": {
        icon: FaLayerGroup,
        number: "01",
        subtitle: "Beautiful spaces, unforgettable moments",
        description:
            "Create the perfect atmosphere for your special celebration with beautiful event decorations.",
        accent: "from-[#E62E77] to-[#F47BA9]",
    },

    "Photography & Videography": {
        icon: FaCamera,
        number: "02",
        subtitle: "Capture every beautiful moment",
        description:
            "Preserve your precious memories with professional photography and cinematic storytelling.",
        accent: "from-[#BD398E] to-[#E979B3]",
    },

    "Car Rental": {
        icon: FaTruck,
        number: "03",
        subtitle: "Make every arrival special",
        description:
            "Find the perfect wedding car, Noah or microbus for your special journey.",
        accent: "from-[#D65A78] to-[#F29A9D]",
    },
};

// ==========================================
// MAIN MEGA MENU
// ==========================================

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

    // Local category state
    const [localCategory, setLocalCategory] = useState(
        categories[0]
    );

    const [selectedService, setSelectedService] = useState(
        EVENT_SERVICES[categories[0]]?.[0]?.name || ""
    );

    const [mobileStep, setMobileStep] = useState("categories");

    // Controlled or local category
    const activeCategory =
        selectedCategory && EVENT_SERVICES[selectedCategory]
            ? selectedCategory
            : localCategory;

    const activeServices = EVENT_SERVICES[activeCategory] || [];

    // Active service
    const activeService =
        activeServices.find(
            (service) => service.name === selectedService
        ) || activeServices[0];

    const childServices = activeService?.children || [];

    const activeConfig =
        CATEGORY_CONFIG[activeCategory] ||
        CATEGORY_CONFIG["Event Decoration"];

    // ==========================================
    // UPDATE SERVICE WHEN CATEGORY CHANGES
    // ==========================================

    useEffect(() => {
        const firstService = EVENT_SERVICES[activeCategory]?.[0];

        setSelectedService(firstService?.name || "");
    }, [activeCategory]);

    // Reset mobile navigation when opened
    useEffect(() => {
        if (mobile) {
            setMobileStep("categories");
        }
    }, [mobile]);

    // ==========================================
    // CLOSE MENU
    // ==========================================

    const closeMenu = () => {
        setMegaMenuOpen?.(false);
        onCloseMenu?.();
    };

    // ==========================================
    // NAVIGATION
    // ==========================================

    const handleNavigate = (name, category) => {
        closeMenu();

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

    // ==========================================
    // CATEGORY SELECTION
    // ==========================================

    const handleCategorySelect = (category) => {
        setLocalCategory(category);
        setSelectedCategory?.(category);

        const firstService = EVENT_SERVICES[category]?.[0];

        setSelectedService(firstService?.name || "");
    };

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    const handleMobileCategory = (category) => {
        handleCategorySelect(category);
        setMobileStep("services");
    };

    const handleMobileService = (service) => {
        setSelectedService(service.name);

        if (service.children?.length) {
            setMobileStep("children");
        } else {
            handleNavigate(service.name, activeCategory);
        }
    };

    const handleMobileBack = () => {
        if (mobileStep === "children") {
            setMobileStep("services");
        } else {
            setMobileStep("categories");
        }
    };

    // ==========================================
    // MOBILE MENU
    // ==========================================

    if (mobile) {
        const ActiveIcon = activeConfig.icon;

        return (
            <div className="w-full overflow-hidden rounded-2xl border border-[#F1DCE5] bg-white shadow-[0_15px_45px_rgba(40,20,30,0.10)]">

                {/* Mobile Header */}
                <div className="flex items-center justify-between border-b border-[#F4E8ED] px-4 py-4">

                    <div className="flex items-center gap-3">

                        {mobileStep !== "categories" && (
                            <button
                                type="button"
                                onClick={handleMobileBack}
                                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F6] text-[#E62E77]"
                                aria-label="Go back"
                            >
                                <FaChevronLeft size={16} />
                            </button>
                        )}

                        <div>
                            <p className="text-[13px] font-bold uppercase tracking-[2px] text-[#E62E77]">
                                EXPLORE UTSHOB
                            </p>

                            <h3 className="mt-0.5 text-sm font-extrabold text-[#29212A]">
                                {mobileStep === "categories"
                                    ? "Explore Services"
                                    : mobileStep === "services"
                                        ? activeCategory
                                        : activeService?.name}
                            </h3>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={closeMenu}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F1E5EA] text-[#77717A] transition hover:border-[#E62E77] hover:text-[#E62E77]"
                        aria-label="Close menu"
                    >
                        <FaXmark size={18} />
                    </button>
                </div>

                {/* Mobile Content */}
                <div className="max-h-[70vh] overflow-y-auto p-4">

                    {/* Step 1: Categories */}
                    {mobileStep === "categories" && (
                        <div className="space-y-3">

                            <p className="mb-3 text-sm text-[#99919A]">
                                Choose what you are planning for.
                            </p>

                            {categories.map((category) => {
                                const config = CATEGORY_CONFIG[category];
                                const Icon = config.icon;

                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() =>
                                            handleMobileCategory(category)
                                        }
                                        className="group flex w-full items-center gap-3 rounded-2xl border border-[#F0E7EB] bg-white p-3 text-left transition-all duration-200 hover:border-[#E62E77] hover:bg-[#FFF8FA]"
                                    >
                                        <div
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${config.accent} text-white shadow-sm`}
                                        >
                                            <Icon size={20} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h4 className="text-sm font-bold text-[#302832]">
                                                {category}
                                            </h4>

                                            <p className="mt-1 text-[14px] text-[#99919A]">
                                                {config.subtitle}
                                            </p>
                                        </div>

                                        <FaChevronRight
                                            className="shrink-0 text-[#E62E77] transition-transform group-hover:translate-x-1"
                                            size={15}
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Step 2: Services */}
                    {mobileStep === "services" && (
                        <div className="space-y-3">

                            <div className="mb-4 rounded-xl bg-[#FFF1F6] p-3">
                                <p className="text-sm leading-relaxed text-[#A64B70]">
                                    {activeConfig.description}
                                </p>
                            </div>

                            {activeServices.map((service, index) => (
                                <button
                                    key={service.name}
                                    type="button"
                                    onClick={() =>
                                        handleMobileService(service)
                                    }
                                    className="group flex w-full items-center gap-3 rounded-xl border border-[#F0E7EB] bg-white p-4 text-left transition-all hover:border-[#E62E77] hover:bg-[#FFF8FA]"
                                >
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF1F6] text-[#E62E77]">
                                        <span className="text-sm font-bold">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <span className="flex-1 text-sm font-bold text-[#342B34]">
                                        {service.name}
                                    </span>

                                    <FaChevronRight
                                        size={15}
                                        className="text-[#E62E77] transition-transform group-hover:translate-x-1"
                                    />
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Step 3: Child Services */}
                    {mobileStep === "children" && (
                        <div className="space-y-3">

                            <div className="rounded-xl bg-[#FFF1F6] p-4">
                                <p className="text-[13px] font-bold uppercase tracking-wider text-[#E62E77]">
                                    SELECTED SERVICE
                                </p>

                                <h4 className="mt-1 text-sm font-extrabold text-[#302832]">
                                    {activeService?.name}
                                </h4>
                            </div>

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
                                    className="group flex w-full items-center gap-3 rounded-xl border border-[#F0E7EB] p-4 text-left transition-all hover:border-[#E62E77] hover:bg-[#FFF8FA]"
                                >
                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1F6] text-[#E62E77]">
                                        <FaCircleCheck size={16} />
                                    </div>

                                    <span className="flex-1 text-sm font-semibold text-[#342B34]">
                                        {child.name}
                                    </span>

                                    <FaArrowUpRightFromSquare
                                        size={15}
                                        className="text-[#E62E77]"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Mobile Footer */}
                <div className="border-t border-[#F4E8ED] bg-[#FFFAFC] px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                        <FaWandMagicSparkles
                            className="text-[#E62E77]"
                            size={13}
                        />

                        <p className="text-[14px] font-medium text-[#95858D]">
                            Make every celebration special with Utshob
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // ==========================================
    // DESKTOP MEGA MENU
    // ==========================================

    return (
        <div className="relative w-full overflow-hidden rounded-[22px] border border-[#F0E3E9] bg-white shadow-[0_25px_70px_rgba(51,20,35,0.12)]">

            {/* Top Accent */}
            <div className="h-[3px] w-full bg-gradient-to-r from-[#E62E77] via-[#F28DB4] to-[#FBE1EC]" />

            <div className="grid min-h-[390px] grid-cols-[27%_34%_39%]">

                {/* =================================
                    LEFT: CATEGORIES
                ================================= */}

                <div className="border-r border-[#F2E8ED] bg-[#FFFAFC] p-6">

                    <div className="mb-7">
                        <div className="mb-2 flex items-center gap-2">
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFE5EF] text-[#E62E77]">
                                <FaGrip size={14} />
                            </div>

                            <span className="text-[13px] font-extrabold uppercase tracking-[2px] text-[#E62E77]">
                                OUR SERVICES
                            </span>
                        </div>

                        <h3 className="text-xl font-extrabold tracking-normal text-[#302832]">
                            What are you
                            <br />
                            planning?
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#A39AA0]">
                            Discover services for your special moments.
                        </p>
                    </div>

                    {/* Category Buttons */}
                    <div className="space-y-2">
                        {categories.map((category) => {
                            const config = CATEGORY_CONFIG[category];
                            const Icon = config.icon;
                            const isActive = activeCategory === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onMouseEnter={() =>
                                        handleCategorySelect(category)
                                    }
                                    onFocus={() =>
                                        handleCategorySelect(category)
                                    }
                                    onClick={() =>
                                        handleCategorySelect(category)
                                    }
                                    className={`group relative flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all duration-200 ${
                                        isActive
                                            ? "border-[#F5C2D5] bg-white shadow-[0_5px_18px_rgba(230,46,119,0.09)]"
                                            : "border-transparent bg-transparent hover:border-[#F4E5EB] hover:bg-white"
                                    }`}
                                >
                                    {isActive && (
                                        <span className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full bg-[#E62E77]" />
                                    )}

                                    <div
                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
                                            isActive
                                                ? `bg-gradient-to-br ${config.accent} text-white shadow-sm`
                                                : "bg-[#F5EDF1] text-[#91828A] group-hover:bg-[#FFE5EF] group-hover:text-[#E62E77]"
                                        }`}
                                    >
                                        <Icon size={18} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p
                                            className={`text-[14px] font-bold leading-snug ${
                                                isActive
                                                    ? "text-[#E62E77]"
                                                    : "text-[#51464E] group-hover:text-[#E62E77]"
                                            }`}
                                        >
                                            {category}
                                        </p>

                                        <p className="mt-1 text-[13px] text-[#A69BA2]">
                                            {config.subtitle}
                                        </p>
                                    </div>

                                    <FaChevronRight
                                        size={13}
                                        className={`shrink-0 transition-all ${
                                            isActive
                                                ? "translate-x-0.5 text-[#E62E77]"
                                                : "text-[#BEB2B9] group-hover:translate-x-0.5 group-hover:text-[#E62E77]"
                                        }`}
                                    />
                                </button>
                            );
                        })}
                    </div>

                    {/* Left Bottom */}
                    <div className="mt-6 flex items-center gap-2 border-t border-[#F1E5EA] pt-4">
                        <FaWandMagicSparkles
                            className="text-[#E62E77]"
                            size={13}
                        />

                        <span className="text-[13px] font-semibold text-[#A79AA2]">
                            Celebrate beautifully with Utshob
                        </span>
                    </div>
                </div>

                {/* =================================
                    MIDDLE: SERVICES
                ================================= */}

                <div className="border-r border-[#F2E8ED] bg-white p-6">

                    <div className="mb-6">
                        <p className="text-[13px] font-extrabold uppercase tracking-[2px] text-[#E62E77]">
                            EXPLORE CATEGORY
                        </p>

                        <h3 className="mt-2 text-xl font-extrabold tracking-normal text-[#302832]">
                            {activeCategory}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#A39AA0]">
                            {activeConfig.description}
                        </p>
                    </div>

                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-[13px] font-bold uppercase tracking-wider text-[#A69BA2]">
                            AVAILABLE SERVICES
                        </span>

                        <span className="rounded-full bg-[#FFF1F6] px-2.5 py-1 text-[13px] font-bold text-[#E62E77]">
                            {activeServices.length} Services
                        </span>
                    </div>

                    <div className="max-h-[250px] space-y-2 overflow-y-auto pr-1">
                        {activeServices.map((service, index) => {
                            const isActive =
                                activeService?.name === service.name;

                            return (
                                <button
                                    key={service.name}
                                    type="button"
                                    onMouseEnter={() =>
                                        setSelectedService(service.name)
                                    }
                                    onFocus={() =>
                                        setSelectedService(service.name)
                                    }
                                    onClick={() => {
                                        setSelectedService(service.name);

                                        if (!service.children?.length) {
                                            handleNavigate(
                                                service.name,
                                                activeCategory
                                            );
                                        }
                                    }}
                                    className={`group flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 ${
                                        isActive
                                            ? "border-[#F2C6D8] bg-[#FFF7FA]"
                                            : "border-[#F1EDF0] bg-white hover:border-[#F2C6D8] hover:bg-[#FFFAFC]"
                                    }`}
                                >
                                    <div
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold ${
                                            isActive
                                                ? "bg-[#FFE5EF] text-[#E62E77]"
                                                : "bg-[#F6F2F4] text-[#A69BA2]"
                                        }`}
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p
                                            className={`text-[14px] font-bold ${
                                                isActive
                                                    ? "text-[#E62E77]"
                                                    : "text-[#51464E] group-hover:text-[#E62E77]"
                                            }`}
                                        >
                                            {service.name}
                                        </p>

                                        <p className="mt-1 text-[13px] text-[#AAA0A6]">
                                            {service.children?.length || 0}{" "}
                                            options available
                                        </p>
                                    </div>

                                    <FaChevronRight
                                        size={13}
                                        className={`shrink-0 transition-transform ${
                                            isActive
                                                ? "translate-x-0.5 text-[#E62E77]"
                                                : "text-[#C1B7BD] group-hover:translate-x-0.5 group-hover:text-[#E62E77]"
                                        }`}
                                    />
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* =================================
                    RIGHT: CHILD SERVICES
                ================================= */}

                <div className="relative flex flex-col overflow-hidden bg-white p-6">

                    {/* Decorative Background */}
                    <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[#FFF0F5] opacity-70 blur-3xl" />

                    <div className="relative z-10">

                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <p className="text-[13px] font-extrabold uppercase tracking-[2px] text-[#E62E77]">
                                    FIND YOUR SERVICE
                                </p>

                                <h3 className="mt-2 text-lg font-extrabold text-[#302832]">
                                    {activeService?.name || "Explore Services"}
                                </h3>

                                <p className="mt-1 text-sm text-[#A39AA0]">
                                    Choose the service that fits your needs.
                                </p>
                            </div>

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0F5] text-[#E62E77]">
                                <FaWandMagicSparkles size={19} />
                            </div>
                        </div>

                        {/* Child Service Cards */}
                        {childServices.length > 0 ? (
                            <div className="grid grid-cols-2 gap-3">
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
                                        className="group flex min-h-[115px] flex-col justify-between rounded-2xl border border-[#F0E5EA] bg-white p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#E62E77] hover:bg-[#FFF8FA] hover:shadow-[0_10px_25px_rgba(230,46,119,0.09)]"
                                    >
                                        <div className="flex w-full items-center justify-between">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0F5] text-[#E62E77] transition-colors group-hover:bg-[#E62E77] group-hover:text-white">
                                                <FaCircleCheck size={15} />
                                            </div>

                                            <FaArrowUpRightFromSquare
                                                size={14}
                                                className="text-[#B8AAB2] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E62E77]"
                                            />
                                        </div>

                                        <div>
                                            <p className="text-[14px] font-bold leading-relaxed text-[#443840] transition-colors group-hover:text-[#E62E77]">
                                                {child.name}
                                            </p>

                                            <p className="mt-1 text-[13px] text-[#AAA0A6]">
                                                Explore service
                                            </p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-xl border border-dashed border-[#EEDCE4] p-6 text-center">
                                <p className="text-sm text-[#A69BA2]">
                                    Select a service to explore more.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Bottom CTA */}
                    <div className="relative z-10 mt-auto pt-6">
                        <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#E62E77] to-[#CB1B65] p-4">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <p className="text-[13px] font-bold uppercase tracking-wider text-white/75">
                                        MAKE IT MEMORABLE
                                    </p>

                                    <h4 className="mt-1 text-sm font-extrabold text-white">
                                        Your perfect event starts here.
                                    </h4>
                                </div>

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                                    <FaWandMagicSparkles size={18} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* =================================
                BOTTOM BAR
            ================================= */}

            <div className="flex items-center justify-between border-t border-[#F2E8ED] bg-[#FFFCFD] px-6 py-3">
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#E62E77]" />

                    <p className="text-[13px] font-medium text-[#9B9097]">
                        Explore our available event services
                    </p>
                </div>

                <div className="flex items-center gap-2 text-[13px] font-bold text-[#E62E77]">
                    MADE FOR YOUR SPECIAL MOMENTS
                    <FaArrowRight size={12} />
                </div>
            </div>
        </div>
    );
}
