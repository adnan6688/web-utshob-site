
import { useState } from "react";
import {
    FiMenu,
    FiX,
    FiChevronDown,
} from "react-icons/fi";

import { Link, useLocation } from "react-router";

import logo from "../assets/logo-utsab (1).webp";
import AuthHooks from "../Components/Shared/Hook/AuthHooks";
import Megamenu from "../Components/MegaMenu/Megamenu";

const Navbar = () => {
    const [activeMenu, setActiveMenu] = useState("/");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [megaMenuOpen, setMegaMenuOpen] = useState(false);

    const [selectedCategory, setSelectedCategory] = useState(
        "Event Decoration"
    );

    const {
        scroll,
        eventServicesRef,
        serviceRef,
        partnerRef,
        howRef,
    } = AuthHooks();

    const location = useLocation();

    const menuItems = [
        {
            label: "Planning Solutions",
            ref: serviceRef,
            path: "/services",
        },
        {
            label: "How Utshob Works",
            ref: howRef,
            path: "/how",
        },
        {
            label: "Join as Partner",
            ref: partnerRef,
            path: "/partner",
        },
    ];

    const handleClick = (item) => {
        if (location.pathname !== "/") {
            return;
        }

        scroll(item.ref);
        setActiveMenu(item.path);
        setMobileMenuOpen(false);
        setMegaMenuOpen(false);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
        setMegaMenuOpen(false);
    };

    const renderMenuItems = (mobile = false) =>
        menuItems.map((item) => {
            const className = `${
                mobile
                    ? "block w-full rounded-lg px-4 py-3 text-left font-medium"
                    : "whitespace-nowrap"
            } ${
                activeMenu === item.path
                    ? "font-semibold text-[#E62E77]"
                    : "text-[#5E6878] hover:text-[#E62E77]"
            } transition-colors duration-200`;

            if (location.pathname !== "/") {
                return (
                    <Link
                        key={item.label}
                        to="/"
                        onClick={closeMobileMenu}
                        className={className}
                    >
                        {item.label}
                    </Link>
                );
            }

            return (
                <button
                    key={item.label}
                    type="button"
                    onClick={() => handleClick(item)}
                    className={className}
                >
                    {item.label}
                </button>
            );
        });

    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b border-white/30 bg-white/90 px-0 shadow-sm backdrop-blur-xl lg:px-3 xl:px-0">

            <div className="mx-auto max-w-[1180px] px-3 sm:px-4 lg:px-0">

                <div className="flex h-16 items-center justify-between gap-3">

                    {/* Logo */}
                    <Link
                        to="/"
                        aria-label="Utshob homepage"
                        className="shrink-0"
                        onClick={closeMobileMenu}
                    >
                        <img
                            className="w-[70px] sm:w-[85px] lg:w-[90px]"
                            src={logo}
                            alt="Utshob"
                            width="507"
                            height="255"
                            decoding="async"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Primary navigation"
                        className="hidden items-center gap-3 text-sm font-medium lg:flex xl:gap-4"
                    >

                        {/* Event Services + Mega Menu */}
                        <div
                            className="relative"
                            onMouseEnter={() => setMegaMenuOpen(true)}
                            onMouseLeave={() => setMegaMenuOpen(false)}
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    setMegaMenuOpen((prev) => !prev)
                                }
                                aria-expanded={megaMenuOpen}
                                className={`flex items-center gap-1.5 whitespace-nowrap py-5 transition-colors duration-200 ${
                                    megaMenuOpen
                                        ? "font-semibold text-[#E62E77]"
                                        : "text-[#5E6878] hover:text-[#E62E77]"
                                }`}
                            >
                                Event Services

                                <FiChevronDown
                                    size={15}
                                    className={`transition-transform duration-300 ${
                                        megaMenuOpen
                                            ? "rotate-180"
                                            : "rotate-0"
                                    }`}
                                />
                            </button>

                            {/* Mega Menu Panel */}
                            <div
                                className={`fixed left-1/2 top-16 z-[60]  min-w-[1180px] -translate-x-1/2 pt-2 transition-all duration-300 ease-in-out ${
                                    megaMenuOpen
                                        ? "visible translate-y-0 opacity-100"
                                        : "invisible -translate-y-2 opacity-0 pointer-events-none"
                                }`}
                            >
                                <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_15px_45px_rgba(17,19,24,0.12)]">

                                    <Megamenu
                                        setMegaMenuOpen={setMegaMenuOpen}
                                        eventServicesRef={eventServicesRef}
                                        scroll={scroll}
                                        selectedCategory={selectedCategory}
                                        setSelectedCategory={setSelectedCategory}
                                    />

                                </div>
                            </div>
                        </div>

                        {/* Other Navigation Items */}
                        {renderMenuItems()}

                    </nav>

                    {/* Right Actions */}
                    <div className="flex shrink-0 items-center gap-2">

                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                            className="hidden cursor-pointer items-center justify-center whitespace-nowrap rounded-[10px] border border-[#DF266F] bg-white px-4 py-2.5 text-sm font-semibold text-[#111318] transition-all duration-300 hover:bg-[#FFF1F6] sm:inline-flex lg:px-5 lg:py-3 lg:text-sm"
                        >
                            Download App
                        </a>

                        {/* Mobile Toggle */}
                        <button
                            type="button"
                            onClick={() => {
                                setMobileMenuOpen((prev) => !prev);
                                setMegaMenuOpen(false);
                            }}
                            aria-label={
                                mobileMenuOpen ? "Close menu" : "Open menu"
                            }
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-navigation"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[#E62E77] bg-white text-[#E62E77] transition-all duration-300 hover:bg-[#FFF1F6] active:scale-95 lg:hidden"
                        >
                            {mobileMenuOpen ? (
                                <FiX size={21} />
                            ) : (
                                <FiMenu size={21} />
                            )}
                        </button>

                    </div>
                </div>

                {/* Mobile Navigation */}
                <div
                    id="mobile-navigation"
                    aria-hidden={!mobileMenuOpen}
                    inert={!mobileMenuOpen}
                    className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
                        mobileMenuOpen
                            ? "max-h-[750px] pb-3 opacity-100"
                            : "max-h-0 pb-0 opacity-0"
                    }`}
                >
                    <nav
                        aria-label="Mobile navigation"
                        className="flex flex-col gap-1 border-t border-[#E2E6EB] pt-2 text-sm font-medium"
                    >

                        {/* Mobile Event Services */}
                        <button
                            type="button"
                            onClick={() =>
                                setMegaMenuOpen((prev) => !prev)
                            }
                            aria-expanded={megaMenuOpen}
                            className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-left transition-colors ${
                                megaMenuOpen
                                    ? "bg-[#FFF1F6] font-semibold text-[#E62E77]"
                                    : "text-[#5E6878]"
                            }`}
                        >
                            Event Services

                            <FiChevronDown
                                className={`transition-transform duration-300 ${
                                    megaMenuOpen ? "rotate-180" : ""
                                }`}
                            />
                        </button>

                        {megaMenuOpen && (
                            <div className="px-1 pb-2">
                                <Megamenu
                                    mobile
                                    setMegaMenuOpen={setMegaMenuOpen}
                                    eventServicesRef={eventServicesRef}
                                    scroll={scroll}
                                    onCloseMenu={closeMobileMenu}
                                    selectedCategory={selectedCategory}
                                    setSelectedCategory={setSelectedCategory}
                                />
                            </div>
                        )}

                        {/* Other Mobile Items */}
                        {renderMenuItems(true)}

                    </nav>
                </div>

            </div>
        </header>
    );
};

export default Navbar;
