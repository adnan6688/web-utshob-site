
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router";

import logo from "../assets/logo-utsab (1).webp";
import AuthHooks from "../Components/Shared/Hook/AuthHooks";

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);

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
            label: "Event Services",
            path: "/",
            ref: eventServicesRef,
        },
        {
            label: "Planning Solutions",
            path: "/services",
            ref: serviceRef,
        },
        {
            label: "How Utshob Works",
            path: "/how",
            ref: howRef,
        },
        {
            label: "Join as Partner",
            path: "/partner",
            ref: partnerRef,
        },
    ];

    const handleNavigation = (item) => {
        setActiveMenu(item.label);
        setMobileMenuOpen(false);

        if (location.pathname !== "/") {
            return;
        }

        if (item.ref) {
            scroll(item.ref);
        } else {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    };

    return (
        <header className="fixed top-0 left-0 z-50 w-full border-b border-gray-100 bg-white shadow-sm">

            <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-4">

                <div className="flex h-[68px] items-center justify-between">

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={() => {
                            setMobileMenuOpen(false);
                            setActiveMenu(null);
                        }}
                        className="shrink-0"
                    >
                        <img
                            src={logo}
                            alt="Utshob"
                            width="507"
                            height="255"
                            className="w-[75px] sm:w-[85px]"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-6 lg:flex">

                        {menuItems.map((item) => (
                            location.pathname !== "/" ? (
                                <Link
                                    key={item.label}
                                    to="/"
                                    onClick={() => setActiveMenu(item.label)}
                                    className={`whitespace-nowrap text-sm font-semibold transition-colors duration-200 ${
                                        activeMenu === item.label
                                            ? "text-[#E62E77]"
                                            : "text-gray-600 hover:cursor-pointer hover:text-[#E62E77]"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <button
                                    key={item.label}
                                    type="button"
                                    onClick={() => handleNavigation(item)}
                                    className={`whitespace-nowrap text-sm hover:cursor-pointer font-semibold transition-colors duration-200 ${
                                        activeMenu === item.label
                                            ? "text-[#E62E77]"
                                            : "text-gray-600 hover:text-[#E62E77]"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            )
                        ))}

                    </nav>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">

                        {/* Download App */}
                        <a
                            href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden rounded-lg border border-[#E62E77] px-4 py-2.5 text-sm font-semibold text-[#E62E77] transition-colors hover:bg-[#FFF1F6] sm:inline-flex"
                        >
                            Download App
                        </a>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() =>
                                setMobileMenuOpen(!mobileMenuOpen)
                            }
                            aria-label={
                                mobileMenuOpen ? "Close menu" : "Open menu"
                            }
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-navigation"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition-colors hover:bg-gray-50 lg:hidden"
                        >
                            {mobileMenuOpen ? (
                                <FiX size={22} />
                            ) : (
                                <FiMenu size={22} />
                            )}
                        </button>

                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <nav
                        id="mobile-navigation"
                        className="border-t border-gray-100 py-3 lg:hidden"
                    >

                        <div className="flex flex-col gap-1">

                            {menuItems.map((item) => (
                                location.pathname !== "/" ? (
                                    <Link
                                        key={item.label}
                                        to="/"
                                        onClick={() => {
                                            setActiveMenu(item.label);
                                            setMobileMenuOpen(false);
                                        }}
                                        className={`rounded-lg px-3 py-3 hover:cursor-pointer text-sm font-semibold transition-colors duration-200 ${
                                            activeMenu === item.label
                                                ? "bg-[#FFF1F6] text-[#E62E77]"
                                                : "text-gray-600 hover:bg-[#FFF1F6] hover:text-[#E62E77]"
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <button
                                        key={item.label}
                                        type="button"
                                        onClick={() => handleNavigation(item)}
                                        className={`rounded-lg px-3 py-3 text-left text-sm font-semibold transition-colors duration-200 ${
                                            activeMenu === item.label
                                                ? "bg-[#FFF1F6] text-[#E62E77]"
                                                : "text-gray-600 hover:cursor-pointer hover:bg-[#FFF1F6] hover:text-[#E62E77]"
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                )
                            ))}

                            {/* Mobile Download App */}
                            <a
                                href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileMenuOpen(false)}
                                className="mt-2 rounded-lg bg-[#E62E77] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#CC0166] sm:hidden"
                            >
                                Download App
                            </a>

                        </div>

                    </nav>
                )}

            </div>
        </header>
    );
};

export default Navbar;
