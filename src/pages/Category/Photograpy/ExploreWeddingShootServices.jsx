
import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const DEFAULT_WEDDING_IMAGE = '/images/weddingPhoto/couple.webp';
import photoshoot from '../../../../public/images/weddingPhoto/photoshoot.webp'
import towmanphoto from '../../../../public/images/weddingPhoto/towmanphoto.webp'
import outdoorshoot from '../../../../public/images/weddingPhoto/outdoorshoot.webp'
import rooftop from '../../../../public/images/weddingPhoto/rooftop.webp'
import holud from '../../../../public/images/weddingPhoto/holud.webp'
import ringphoto from '../../../../public/images/weddingPhoto/ringphoto.webp'
const WEDDING_SHOOT_SERVICES = [
    {
        title: 'Wedding Photography',
        description:
            'Find wedding photographers based on coverage hours, specific requirements, editing and final deliverables.',
        image: DEFAULT_WEDDING_IMAGE,
        link: '/photography-videography/wedding-photography/',
    },
    {
        title: 'Wedding Videography',
        description:
            'Find videographers for wedding cinematography, coverage and video editing requirements.',
        image: photoshoot,
        link: '/photography-videography/wedding-videography/',
    },
    {
        title: 'Wedding Photo & Video Combo',
        description:
            'Define photography and videography together and compare complete wedding photo-video quotations.',
        image: towmanphoto,
        link: '/photography-videography/wedding-photo-video-package/',
    },
    {
        title: 'Pre-Wedding Shoot',
        description:
            'Plan a photography, videography or combined shoot before the wedding.',
        image: outdoorshoot,
        link: '/photography-videography/pre-wedding-photography/',
    },
    {
        title: 'Post-Wedding Shoot',
        description:
            'Arrange a dedicated couple photography or video session after the wedding.',
        image: rooftop,
        link: '/photography-videography/post-wedding-shoot/',
    },
    {
        title: 'Holud Photography & Videography',
        description:
            'Request dedicated coverage for Gaye Holud.',
        image: holud,
        link: '/photography-videography/holud-photography/',
    },
    {
        title: 'Engagement Photography & Videography',
        description:
            'Arrange coverage for Engagement, Paka Kotha, Paan Chini or Ring Ceremony.',
        image: ringphoto,
        link: '/photography-videography/engagement-photography/',
    },
];

const ExploreWeddingShootServices = () => {
    return (
        <section className="w-full bg-[#F5F6F8] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1216px]">

                {/* Section Heading */}
                <div className="mb-4">
                    <h2 className="text-[19px] font-bold tracking-normal text-[#171B24] sm:text-3xl">
                        Explore Wedding Shoot Services
                    </h2>

                    <p className="mt-1.5 text-[14px]  text-[#737B84] sm:text-[15px]">
                        Choose the wedding shoot service that matches the program and output you need. Each card links to its focused child service page.
                    </p>
                </div>

                {/* Service Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                    {WEDDING_SHOOT_SERVICES.map((service) => (
                        <div
                            key={service.title}
                            className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E4E7EB] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E62E77]"
                        >
                            {/* Image */}
                            <div className="aspect-[2.35/1] w-full overflow-hidden bg-[#FFF1F6]">
                                <img
                                    src={service.image || DEFAULT_WEDDING_IMAGE}
                                    alt={`${service.title} by Utshob`}
                                    width="600"
                                    height="255"
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = DEFAULT_WEDDING_IMAGE;
                                    }}
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-1 flex-col p-3">
                                <h3 className="text-[14px] font-bold leading-snug text-[#171B24]">
                                    {service.title}
                                </h3>

                                <p className="mt-1.5 min-h-[34px] text-[13px] leading-[1.6] text-[#737B84]">
                                    {service.description}
                                </p>

                                {/* CTA - Non Clickable */}
                                {/* <div className="mt-auto pt-3">
                                    <span className="flex min-h-[32px] w-full items-center justify-center gap-2 rounded-md border border-[#E99AB9] bg-[#FFF5F8] text-[13px] font-semibold text-[#CC0166] transition-all duration-200 group-hover:border-[#CC0166] group-hover:bg-[#CC0166] group-hover:text-white">
                                        View Service
                                        <FiArrowRight
                                            size={15}
                                            className="transition-transform duration-200 group-hover:translate-x-1"
                                        />
                                    </span>
                                </div> */}
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default ExploreWeddingShootServices;
