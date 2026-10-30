import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router";
import logo from '../assets/logo-utsab (1).png';
import AuthHooks from "../Components/Shared/Hook/AuthHooks";
import Button from "../Components/Shared/Button";

const Navbar = () => {

    const [activeMenu, setActiveMenu] = useState('/');
    const { homeRef, scroll, serviceRef, partnerRef, howRef } = AuthHooks();
    const location = useLocation();

    const menuItems = [
        { label: 'Event Services', ref: homeRef, path: '/' },
        { label: 'Planning Solutions', ref: serviceRef, path: '/services' },
        { label: 'How Utshob Works', ref: howRef, path: '/how' },
        { label: 'Join as Partner', ref: partnerRef, path: '/partner' },
    ];

    const handleClick = (item) => {
        scroll(item.ref);
        setActiveMenu(item.path);
    };

    return (
        <div className="fixed left-0 top-0 z-50 w-full bg-white/20 shadow-lg backdrop-blur-3xl">
            <div className="mx-auto max-w-[1180px] px-2 sm:px-4 lg:px-0">
                <div className="flex h-16 items-center justify-between gap-2">

                    {/* Logo */}
                    <Link to="/" className="shrink-0">
                        <img
                            className="w-[70px] sm:w-[90px]"
                            src={logo}
                            alt="Logo"
                        />
                    </Link>

                    {/* Desktop Menu: Large devices only */}
                    <div className="hidden lg:flex items-center gap-3 xl:gap-4">
                        {menuItems.map((item) => {
                            if (location.pathname !== "/") {
                                return (
                                    <Link
                                        key={item.label}
                                        to="/"
                                        className={`whitespace-nowrap text-sm xl:text-base ${activeMenu === item.path ? "txt" : ""
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            }

                            return (
                                <span
                                    key={item.label}
                                    onClick={() => handleClick(item)}
                                    className={`cursor-pointer whitespace-nowrap text-sm xl:text-base ${activeMenu === item.path ? "txt" : ""
                                        }`}
                                >
                                    {item.label}
                                </span>
                            );
                        })}
                    </div>

                    {/* Two Buttons: All devices */}
                    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">

                        <Button className="rounded-[8px] sm:rounded-[10px] bg-[#E62E77] px-2 sm:px-4 lg:px-5 py-2 sm:py-3 text-[10px] sm:text-[13px] lg:text-[14px] font-semibold leading-[145%] text-white whitespace-nowrap">
                            Get Quotations in App
                        </Button>

                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] sm:rounded-[10px] border border-[#E62E77] bg-white px-2 sm:px-4 lg:px-5 py-2 sm:py-3 text-[10px] sm:text-[13px] lg:text-[14px] font-semibold leading-[145%] text-[#111318]"
                        >
                            Download App
                        </a>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
