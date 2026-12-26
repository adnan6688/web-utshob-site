
import { ArrowRight } from "lucide-react";
import React from "react";

const RelatedWeddingServices = ({
    title = "Related Wedding Services",
    description = "Continue to the specific wedding shoot service you need, or complete the wider wedding plan through related Utshob services.",

    weddingServices = [
        {
            title: "Wedding Photography",
            href: "/wedding-photography",
        },
        {
            title: "Wedding Videography",
            href: "/wedding-videography",
        },
        {
            title: "Wedding Photo & Video Combo",
            href: "/photography-videography",
        },
        {
            title: "Pre-Wedding Photography",
            href: "/pre-wedding-photography",
        },
        {
            title: "Post-Wedding Shoot",
            href: "/post-wedding-shoot",
        },
        {
            title: "Holud Photography",
            href: "/photography-videography",
        },
        {
            title: "Engagement Photography",
            href: "/engagement-photography",
        },
    ],

    otherServices = [
        {
            title: "Event Decoration",
            href: "/event-decoration",
        },
        {
            title: "Wedding Planner",
            href: "/wedding-planning",
        },
    ],
}) => {
    const ServiceCard = ({ service }) => (
        <a
            href={service.href}
            className="group flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-[#E2E6EB] bg-white px-3 py-2.5 transition-all duration-300 hover:border-[#E62E77] hover:shadow-sm"
        >
            <span className="text-sm font-medium text-[#222222] transition-colors group-hover:text-[#E62E77] sm:text-sm brder">
                {service.title}
            </span>

            <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-[#E62E77]">
                View
                <ArrowRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                />
            </span>
        </a>
    );

    return (
        <section className="w-full bg-[#F5F6F8] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Section Heading */}
                <div className="mb-5">
                    <h2 className="text-xl font-bold leading-normal text-[#171717] sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mt-3 text-[11px] leading-[1.7] text-[#737780] sm:text-[15px]">
                        {description}
                    </p>
                </div>

                {/* Wedding Shoot Services */}
                <div className="mb-5">

                    <h3 className="mb-3 text-sm font-bold  tracking-normal text-[#E62E77]">
                        Wedding Shoot Services
                    </h3>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                        {weddingServices.map((service, index) => (
                            <ServiceCard
                                key={service.title || index}
                                service={service}
                            />
                        ))}
                    </div>

                </div>

                {/* Complete Your Wedding */}
                <div>

                    <h3 className="mb-3 text-sm font-bold  tracking-normal text-[#E62E77]">
                        Complete Your Wedding
                    </h3>

                    <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                        {otherServices.map((service, index) => (
                            <ServiceCard
                                key={service.title || index}
                                service={service}
                            />
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default RelatedWeddingServices;
