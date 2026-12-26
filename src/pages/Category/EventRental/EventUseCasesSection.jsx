
import React from "react";

const defaultEvents = [
    {
        id: 1,
        title: "Wedding Event Rental",
        description:
            "Pandal, event chairs and tables, sofa or mats, Chef/Waiter manpower, Crockery and Cookware as needed.",
    },
    {
        id: 2,
        title: "Social & Family Programs",
        description:
            "Select furniture, shelter, Crockery or event support for family gatherings and social occasions.",
    },
    {
        id: 3,
        title: "Office & Corporate Programs",
        description:
            "Arrange seating, tables, event support staff, tents or serving equipment for office functions.",
    },
    {
        id: 4,
        title: "Milad & Mahfil",
        description:
            "Choose suitable Pandal/Tent, mats, chairs and required support based on the program.",
    },
    {
        id: 5,
        title: "Puja & Cultural Programs",
        description:
            "Specify event furniture, shelter, support manpower or supplies according to actual needs.",
    },
];

const EventUseCasesSection = ({
    events = defaultEvents,
    title = "Event Rental for Weddings, Family & Community Programs",
    subtitle = "Different events need different combinations of rental equipment and service support.",

}) => {
    return (
        <section className={``}>
            <div className="">

                {/* Heading */}
                <div className="mb-7 sm:mb-8">
                    <h2 className="text-2xl font-bold leading-normal tracking-normal text-[#202534] sm:text-3xl lg:text-[30px]">
                        {title}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#747984] sm:text-base">
                        {subtitle}
                    </p>
                </div>

                {/* Event Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {events.map((event) => (
                        <article
                            key={event.id}
                            className="flex min-h-[148px] flex-col rounded-2xl border border-[#E8E9ED] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E62E77]/40 hover:shadow-md sm:min-h-[148px] sm:p-6"
                        >
                            {/* Pink Accent */}
                            <span
                                aria-hidden="true"
                                className="mb-4 block h-1 w-7 rounded-full bg-[#E62E77]"
                            />

                            {/* Title */}
                            <h3 className="text-sm font-bold leading-snug text-[#202534] sm:text-base">
                                {event.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-5 text-sm leading-[1.7] text-[#747984] sm:text-base">
                                {event.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventUseCasesSection;
