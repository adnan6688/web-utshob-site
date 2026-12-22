
import React from "react";

const DEFAULT_SERVICES = [
    {
        title: "Palki Rental",
        description:
            "Traditional bridal entry, wedding ceremonies and photoshoots. Specify the Palki type or design and required bearer count.",
        image:
            "/images/band-party/palki.webp",
        alt: "Gold-colored flower-decorated traditional wedding Palki",
    },
    {
        title: "Horse Carriage / Cart Rental",
        description:
            "Horse-drawn carriage or Ghorar Gari for Groom Entry, Borjatra, processions, photoshoots and cultural events.",
        image:
            "/images/band-party/horse-rental.webp",
        alt: "Decorated horse carriage for wedding procession",
    },
    {
        title: "Horse Rental",
        description:
            "Single horse for Groom Entry, Borjatra, processions or celebrations. Define breed, carrying capacity and event needs.",
        image:
            "/images/band-party/horse.webp",
        alt: "White ceremonial horse with red and gold wedding decoration",
    },
    {
        title: "Band Party",
        description:
            "Band team for weddings, processions, cultural programs and celebrations. Specify member count and performance needs.",
        image:
            "/images/band-party/dhol.webp",
        alt: "Wedding band party performers with musical instruments",
    },
    {
        title: "Dhol Player / Dhuli / Dhaki",
        description:
            "Dhol and Dhaki performers for wedding entry, Borjatra, Puja or cultural events. Specify the number of players.",
        image:
            "/images/band-party/paridhol.webp",
        alt: "Traditional Dhol players for wedding and cultural events",
    },
    {
        title: "Royal Umbrella Rental",
        description:
            "Ceremonial Royal Umbrella for Bridal Entry, Groom Entry and processions. Specify quantity and bearer requirements.",
        image:
            "/images/band-party/handfan.webp",
        alt: "Traditional red Royal Umbrella bearers for wedding entry",
    },
];

export default function PalkiServicesSection({ data = {} }) {
    const {
        title = "Explore Palki, Rides & Band Services",
        subtitle = "Choose the service that fits your requirement, or combine several services in one request when your event needs more than one.",
        services = DEFAULT_SERVICES,
    } = data;

    return (
        <section className="">
            <div className="">

                {/* Section Heading */}
                <div className="mb-7">
                    <h2 className="text-[25px] font-bold leading-tight text-[#202431] sm:text-[30px] lg:text-[35px]">
                        {title}
                    </h2>

                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#68717E] sm:text-base">
                        {subtitle}
                    </p>
                </div>

                {/* Service Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    {services.map((service, index) => (
                        <article
                            key={`${service.title}-${index}`}
                            className="group min-w-0 overflow-hidden rounded-[17px] border border-[#E9EBEF] bg-white p-2 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#F0B7CE] "
                        >
                            {/* Image */}
                            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] bg-[#F3F4F6]">

                                <img
                                    src={service.image}
                                    alt={service.alt}
                                    loading={index < 3 ? "eager" : "lazy"}
                                    decoding="async"
                                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                                />

                            </div>

                            {/* Content */}
                            <div className="px-1.5 pb-2 pt-4">

                                <h3 className="text-base font-bold text-[#202431] transition-colors duration-300 group-hover:text-[#E62E77]">
                                    {service.title}
                                </h3>

                                <p className="mt-3 text-[13px] leading-[1.6] text-[#737B86]">
                                    {service.description}
                                </p>

                                {/* Subtle Hover Indicator */}
                                <div className="mt-3 h-[2px] w-0 rounded-full bg-[#E62E77] transition-all duration-500 ease-out group-hover:w-12" />

                            </div>
                        </article>
                    ))}

                </div>
            </div>
        </section>
    );
}
