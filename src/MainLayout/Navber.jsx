import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router";
import logo from '../assets/logo-utsab (1).png';
import AuthHooks from "../Components/Shared/Hook/AuthHooks";
import Button from "../Components/Shared/Button";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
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
        setIsOpen(false);
    };

    return (
        <div className="bg-white/20 backdrop-blur-3xl shadow-lg w-full fixed top-0 left-0 z-50">
            <div className="px-2 sm:px-2 md:px-0 max-w-[1280px] mx-auto">
                <div className="flex justify-between items-center h-16">
                    <Link to={'/'} className="cursor-pointer">
                        <div className="text-xl font-bold">
                            <img className="w-[90px]" src={logo} alt="Logo" />
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
                        {menuItems.map((item) => {
                            if (location.pathname !== '/') {
                                return (
                                    <Link
                                        key={item.label}
                                        to="/"
                                        className={`cursor-pointer md:text-[13px] lg:text-base ${activeMenu === item.path ? 'txt' : ''}`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            }

                            return (
                                <span
                                    key={item.label}
                                    onClick={() => handleClick(item)}
                                    className={`cursor-pointer md:text-[13px] lg:text-base ${activeMenu === item.path ? 'txt' : ''}`}
                                >
                                    {item.label}
                                </span>
                            );
                        })}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 md:gap-x-2 gap-y-3">
                        <Button className="text-[14px] leading-[145%] tracking-normal font-semibold px-5 py-3 rounded-[10px] bg-[#E62E77] text-white">
                            Get Quotations in App
                        </Button>

                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                            className="inline-flex items-center justify-center text-[14px] leading-[145%] tracking-normal font-semibold px-5 py-3 rounded-[10px] border border-[#E62E77] bg-white text-[#111318]"
                        >
                            Download App
                        </a>
                    </div>


                    {/* <div className="md:hidden">
                        {isOpen ? (
                            <FiX className="h-7 w-7 cursor-pointer txt" onClick={() => setIsOpen(false)} />
                        ) : (
                            <FiMenu className="h-7 w-7 cursor-pointer txt" onClick={() => setIsOpen(true)} />
                        )}
                    </div> */}
                </div>
            </div>


            {isOpen && (
                <div className="md:hidden bg-white shadow-lg">
                    <div className="flex flex-col items-start space-y-3 sm:space-y-2 px-4 sm:px-5 py-2 text-sm">
                        {menuItems.map((item) => {
                            if (location.pathname !== '/') {
                                return (
                                    <Link
                                        key={item.label}
                                        to="/"
                                        onClick={() => setIsOpen(false)}
                                        className={`cursor-pointer md:text-[13px] lg:text-base ${activeMenu === item.path ? 'txt' : ''}`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            }

                            return (
                                <span
                                    key={item.label}
                                    onClick={() => handleClick(item)}
                                    className={`cursor-pointer md:text-[13px] lg:text-base ${activeMenu === item.path ? 'txt' : ''}`}
                                >
                                    {item.label}
                                </span>
                            );
                        })}

                        <div className=" h-[35px] py-1  text-black  rounded-lg text-[17px] cursor-pointer w-full text-center flex items-center ">


                            <a
                                onClick={() => setIsOpen(false)}
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                            >
                                Download App
                            </a>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
