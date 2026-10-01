import { Facebook, Instagram, Youtube } from "lucide-react";
import { FaInstagramSquare, FaPhone, FaYoutube } from "react-icons/fa";
import { MdOutlineFacebook } from "react-icons/md";
import { SiLinkedin } from "react-icons/si";
import { Link } from "react-router";
import insta from '../assets/insta.png'


const Footer = () => {



    const scrollToTop = () => {

        window.scrollTo({
            top: 5,
            behavior: "smooth",
        });
    };

    return (
        <footer className="bg-base-200 border-t border-base-300 mt-10">
            <div className=" max-w-[1280px] px-4 lg:px-0 mx-auto py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm">



                <div>
                    <h2 className="font-bold text-[19px] mb-3">About Utshob.xyz</h2>
                    <div className=" space-y-1">
                        <p>Utshob.xyz is the first on-demand</p>
                        <p>marketplace of event services in Bangladesh </p>
                        <p>to help vendors expedite business growth ,</p>
                        <p>consumers organize affordable, gorgeous, and hassle-free events with</p>
                        <p>innovative tech solutions.. <span className="txt"><Link to={'/about-us'}>
                            More...</Link> </span> .</p>
                    </div>
                </div>


                <div className="hidden sm:block ">
                    <h2 className="font-bold text-lg mb-3">Services</h2>
                    <ul className="space-y-2 ">
                        <li><a href="/">Event Decor</a></li>
                        <li><a href="/">Rides & Band Party</a></li>
                        <li><a href="/">Vehicle Rental</a></li>
                        <li><a href="/">Memories</a></li>
                        <li><a href="/">Decorator</a></li>
                        <li><a href="/">Lighting </a></li>
                    </ul>
                </div>


                <div className="block sm:hidden ">
                    <h2 className="font-bold text-lg mb-3">Services</h2>
                    <ul className="space-y-2 pl-5 list-disc">
                        <li ><a href="/">Event Decor</a></li>
                        <li><a href="/">Rides & Band Party</a></li>
                        <li><a href="/">Vehicle Rental</a></li>
                        <li><a href="/">Memories</a></li>
                        <li><a href="/">Decorator </a></li>
                        <li><a href="/">Lighting </a></li>
                    </ul>
                </div>


                <div>
                    <h2 className="font-bold text-lg mb-3">Site Links</h2>
                    <ul className="space-y-1 ">



                        <a target="_blank" href="https://play.google.com/store/apps/details?id=xyz.Utshob&pli=1">
                            <li>Download Customer app</li></a>
                        <li>

                            <a href="https://play.google.com/store/apps/details?id=xyz.utshob.partner" target="_blank">
                                Download Partner app</a>
                        </li>

                        <li onClick={() => scrollToTop()} ><Link to={'/privacy-policy'} >Privacy Policy</Link></li>
                        <li onClick={() => scrollToTop()} ><Link to={'/refund'}>Cancellation and Refund</Link></li>
                        <li onClick={() => scrollToTop()} ><Link to={'/terms-and-conditions'}>Terms of Use</Link></li>
                        <li onClick={() => scrollToTop()} ><Link to={'/about-us'} >About Us</Link></li>
                        {/* <li onClick={() => scrollToTop()}><Link to={'/delete-account'} >Delete Account</Link></li> */}

                    </ul>
                </div>


                <div>

                    <h2 className="font-bold text-lg mb-3">Contact</h2>
                    <div className="max-w-4xl mx-auto  space-y-2 text-sm">
                        <p>Contact us for any kind of support 24/7.</p>
                        <div className="flex  items-center  gap-2">+88 01575 336382</div>
                        <p>info@utshob.xyz</p>


                    </div>

                    <div className="flex gap-4 mt-4">
                        <a target="_blank" href="https://www.facebook.com/utshob.xyz.official" className="hover:text-primary flex justify-center items-center">

                            <MdOutlineFacebook size={40} className="text-blue-600" />
                        </a>

                        <a target="_blank" href="https://www.linkedin.com/company/utshob-xyz/" className="hover:text-primary flex justify-center items-center"><SiLinkedin size={30} className=" text-blue-700 " /></a>



                        <a target="_blank" href="https://www.instagram.com/utshob.xyz/" className="flex justify-center items-center">

                            {/* <FaInstagramSquare size={25} className="text-red-500" /> */}

                            <img src={insta} alt="" />
                        </a>
                        <div className="flex justify-center items-center">
                            <FaYoutube size={40} className="text-red-600" />
                        </div>
                    </div>
                </div>
            </div>


            <div className="text-center text-gray-600 bg-gray-200  text-xs py-4 border-t border-base-300 mt-2">
                &copy; 2021 - {new Date().getFullYear()} Utshob Platform Limited. All rights reserved.
            </div>

        </footer>
    );
};

export default Footer;
