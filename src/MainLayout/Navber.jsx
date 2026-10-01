import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router";
import logo from '../assets/logo-utsab (1).png';
import AuthHooks from "../Components/Shared/Hook/AuthHooks";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState('/');
    const { homeRef, scroll, serviceRef, customerRef, whyRef, partnerRef, howRef } = AuthHooks();
    const location = useLocation();

    const menuItems = [
        { label: 'Home', ref: homeRef, path: '/' },
        { label: 'Services', ref: serviceRef, path: '/services' },
        { label: 'How to use', ref: howRef, path: '/how' },
        { label: 'Why Us', ref: whyRef, path: '/why' },
        { label: 'Join As Partner', ref: partnerRef, path: '/partner' },
        { label: 'Customer Care', ref: customerRef, path: '/customer' },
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
                    <div className="hidden md:flex items-center space-x-2 lg:space-x-6">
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

                        <div className="ml-2 border px-3 py-1 md:px-4 lg:px-4 bg-primary text-white rounded-lg cursor-pointer">
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                                className=" h-[35px] flex items-center justify-center"
                            >
                                Download
                            </a>
                        </div>
                    </div>


                    <div className="md:hidden">
                        {isOpen ? (
                            <FiX className="h-7 w-7 cursor-pointer txt" onClick={() => setIsOpen(false)} />
                        ) : (
                            <FiMenu className="h-7 w-7 cursor-pointer txt" onClick={() => setIsOpen(true)} />
                        )}
                    </div>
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
