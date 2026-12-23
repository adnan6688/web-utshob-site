
import React from "react";

const defaultServicesOfThis = [
    {
        id: 1,
        title: "Event Decoration",
        link: "/event-decoration"
    },
    {
        id: 2,
        title: "Photography & Videography",
        link: "/photography-videography"
    },
    {
        id: 3,
        title: "Car Rental",
        link: "/car-rental"
    },
    {
        id: 4,
        title: "Palki, Rides & Bands",
        link: "/palki-rides-bands/"
    },
    {
        id: 5,
        title: "Event Rental",
        link: "/event-rental"
    },
    {
        id: 6,
        title: "Cake",
        link: "/cake"
    },
];

const RelatedServicesSection = ({
    services = defaultServicesOfThis,
    title = "Complete Your Event in One App",
    subtitle = "Add decoration, photography, transport, music and other services to your event.",

}) => {
    return (
        <section className={``}>
            <div className="">

                {/* Heading */}
                <div className="mb-7 sm:mb-8">
                    <h2 className="text-2xl font-bold leading-tight tracking-normal text-[#202534] sm:text-3xl lg:text-[30px]">
                        {title}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#747984] sm:text-base">
                        {subtitle}
                    </p>
                </div>

                {/* Related Services */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {services.map((service) => {
                        const content = (
                            <article
                                className="group flex min-h-[100px] items-center gap-4 rounded-2xl border border-[#E8E9ED] bg-white px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E62E77]/30 hover:shadow-md sm:min-h-[112px] sm:px-5"
                            >
                                {/* Pink Accent */}
                                <span
                                    aria-hidden="true"
                                    className="h-14 w-[5px] shrink-0 rounded-full bg-[#E62E77] transition-all duration-300 group-hover:h-16"
                                />

                                {/* Service Title */}
                                <h3 className="text-sm font-bold leading-snug text-[#202534] sm:text-base lg:text-lg">
                                    {service.title}
                                </h3>
                            </article>
                        );

                        return service.link ? (
                            <a
                                key={service.id}
                                href={service.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block"
                            >
                                {content}
                            </a>
                        ) : (
                            <div key={service.id}>
                                {content}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default RelatedServicesSection;
