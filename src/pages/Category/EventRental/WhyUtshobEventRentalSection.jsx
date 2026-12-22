
import React from "react";

const defaultStats = [
    {
        id: 1,
        number: "800+",
        label: "Programs",
    },
    {
        id: 2,
        number: "1,500+",
        label: "Services Delivered",
    },
    {
        id: 3,
        number: "2,000+",
        label: "Verified Providers",
    },
];

const WhyUtshobEventRentalSection = ({
    stats = defaultStats,
    title = "Why Use Utshob for Event Rental?",
    subtitle = "Define what your program actually needs, receive relevant bids and compare before booking.",
    note = "One requirement can cover Pandal, furniture, Chef/Waiter manpower, Crockery and Cookware.",

}) => {
    return (
        <section
            className={``}
        >
            <div className="">

                {/* Heading */}
                <div className="mb-5 sm:mb-6">
                    <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#202534] sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mt-2 text-xs leading-6 text-[#747984] sm:text-sm">
                        {subtitle}
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                    {stats.map((stat) => (
                        <article
                            key={stat.id}
                            className="flex min-h-[105px] flex-col justify-center rounded-xl border border-[#F0E5EA] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:min-h-[110px] sm:p-5"
                        >
                            <span className="text-2xl font-bold leading-tight text-[#E62E77] sm:text-3xl">
                                {stat.number}
                            </span>

                            <h3 className="mt-1.5 text-xs font-semibold text-[#202534] sm:text-sm">
                                {stat.label}
                            </h3>
                        </article>
                    ))}
                </div>

                {/* Bottom Note */}
                <p className="mt-4 text-xs leading-6 text-[#747984] sm:text-sm">
                    {note}
                </p>
            </div>
        </section>
    );
};

export default WhyUtshobEventRentalSection;
