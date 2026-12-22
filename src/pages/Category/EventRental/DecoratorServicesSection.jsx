
import React from "react";

const defaultServices = [
    {
        id: 1,
        title: "Pandel",
        description:
            "Arrange a Pandal, Tent or Shamiana for weddings, family events, office programs, Milad, Mahfil and Puja.",
        image:
            "/images/event-rental/pandel.webp",
        imageAlt:
            "Pandal tent and Shamiana rental setup for weddings and events in Bangladesh",
    },
    {
        id: 2,
        title: "Chair, Table & Sofa Rental",
        description:
            "Rent chairs, tables, sofas, mats and other event furniture based on your guests and seating needs.",
        image:
            "/images/event-rental/hotel.webp",
        imageAlt:
            "Event furniture rental including guest chairs, tables and sofas",
    },
    {
        id: 3,
        title: "Chef & Waiter",
        description:
            "Arrange Chef or Waiter manpower for your event. These are staff services, not a catering food package.",
        image:
            "/images/event-rental/food_distribute.webp",
        imageAlt:
            "Chef and waiter manpower support for weddings and events in Bangladesh",
    },
    {
        id: 4,
        title: "Crockery & Cookware",
        description:
            "Arrange Crockery and Cookware based on guest count. Relevant partners propose adequate quantities and bid.",
        image:
            "/images/event-rental/event_things.webp",
        imageAlt:
            "Event crockery rental and cookware equipment for weddings and programs",
    },
];

const DecoratorServicesSection = ({
    services = defaultServices,
    title = "Explore Event Rental & Support Services",
    subtitle = "Choose the rental or support service you need, or combine services in one requirement.",
}) => {
    return (
        <section
            id="decorator-services"
            className={``}
        >
            <div className="">

                {/* Section Heading */}
                <div className="mb-7 sm:mb-8">
                    <h2 className="text-2xl font-bold leading-normal tracking-normal text-[#202534] sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-[#737984] sm:text-base">
                        {subtitle}
                    </p>
                </div>

                {/* Service Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 lg:gap-6">
                    {services.map((service) => (
                        <article
                            key={service.id}
                            className="group overflow-hidden rounded-2xl border border-[#E8E9ED] bg-white p-2  transition-all duration-300 hover:-translate-y-1 "
                        >
                            {/* Image */}
                            <div className="relative aspect-[16/6] overflow-hidden rounded-xl bg-[#F1F2F4] sm:aspect-[16/6.5]">
                                <img
                                    src={service.image}
                                    alt={service.imageAlt || service.title}
                                    title={service.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="px-1.5 pb-2 pt-3 sm:px-1.5 sm:pb-2.5 sm:pt-4">
                                <h3 className="text-base font-bold leading-snug text-[#202534] sm:text-lg">
                                    {service.title}
                                </h3>

                                <p className="mt-2 min-h-[48px] text-xs leading-[1.7] text-[#747984] sm:text-sm">
                                    {service.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DecoratorServicesSection;
