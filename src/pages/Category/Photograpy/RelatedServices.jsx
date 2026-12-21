
import React from 'react';
import { FaArrowRight } from 'react-icons/fa6';

const RelatedServices = ({
    title = 'Related Services',

    services = [
        {
            name: 'Wedding Videography',
            href: '/wedding-videography',
        },
        {
            name: 'Wedding Photo & Video Combo',
            href: '/wedding-photo-video-combo',
        },
        {
            name: 'Holud Photography',
            href: '/holud-photography',
        },
        {
            name: 'Engagement Photography',
            href: '/engagement-photography',
        },
        {
            name: 'Pre-Wedding Photography',
            href: '/pre-wedding-photography',
        },
        {
            name: 'Post-Wedding Shoot',
            href: '/post-wedding-shoot',
        },
        {
            name: 'Wedding Decoration',
            href: '/wedding-decoration',
        },
        {
            name: 'Wedding Planner',
            href: '/wedding-planner',
        },
    ],

    onServiceClick,
}) => {
    return (
        <section className="w-full rounded-2xl bg-[#F3F5F7] px-4 py-7 sm:px-6 sm:py-9 lg:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Section Heading */}
                <h2 className="mb-4 text-xl font-bold tracking-normal text-[#171C24] sm:text-2xl">
                    {title}
                </h2>

                {/* Services Grid */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">

                    {services.map((service, index) => (
                        <a
                            key={`${service.name}-${index}`}
                            href={service.href || '#'}
                            onClick={(event) => {
                                if (onServiceClick) {
                                    event.preventDefault();
                                    onServiceClick(service);
                                }
                            }}
                            className="group flex min-h-[51px] items-center gap-3 rounded-xl border border-[#E7E9EC] bg-white px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2C4D7] hover:shadow-[0_5px_14px_rgba(0,0,0,0.05)] sm:px-4"
                        >
                            {/* Arrow Icon */}
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0F5] text-[#E62E77] transition-all duration-200 group-hover:bg-[#E62E77] group-hover:text-white">
                                <FaArrowRight
                                    size={11}
                                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                                />
                            </span>

                            {/* Service Name */}
                            <span className="text-sm font-semibold leading-5 text-[#252932] transition-colors duration-200 group-hover:text-[#E62E77] sm:text-[13px]">
                                {service.name}
                            </span>
                        </a>
                    ))}

                </div>

                {/* Empty State */}
                {services.length === 0 && (
                    <div className="rounded-xl border border-dashed border-gray-300 bg-white py-8 text-center">
                        <p className="text-sm text-gray-500">
                            No related services available.
                        </p>
                    </div>
                )}

            </div>
        </section>
    );
};

export default RelatedServices;
