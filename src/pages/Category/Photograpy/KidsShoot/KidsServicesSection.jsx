import React from "react";

const defaultServices = [
    {
        id: 1,
        title: "Newborn Photoshoot",
        description:
            "Photography based on baby's age, location and session needs.",
        image: "/images/bbyshoot/kids.webp",
        alt: "Newborn Photoshoot",
        imagePosition: " object-[center_20%]"
    },
    {
        id: 2,
        title: "Kids Photoshoot",
        description:
            "Photography for older babies and children based on theme, location and required output.",
        image: "/images/bbyshoot/kids-lough.webp",
        alt: "Kids Photoshoot",
        imagePosition: " object-[center_40%]"
    },
];

// Tailwind safe dynamic column mapping
const columnClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
};

const KidsServicesSection = ({
    title = "Explore Baby & Kids Services",
    subtitle = "Choose the relevant service based on your child's age and the kind of session you want.",
    services = defaultServices,
    columns = 2, // Default large device column (2 বা 3 যেকোনোটি দিতে পারবেন)
}) => {
    const gridClass = columnClasses[columns] || columnClasses[2];

    return (
        <section className="">
            <div className="">
                {/* Header */}
                <div className="mb-6">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#142334] tracking-normal">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="mt-2 text-sm sm:text-[16px] text-[#5a6b7c]">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Cards Grid */}
                <div className={`grid ${gridClass} gap-5`}>
                    {services.map((service, index) => (
                        <div
                            key={service.id ?? index}
                            className="bg-white rounded-xl border border-[#E3E7ED] p-3.5  duration-200"
                        >
                            {/* Image */}
                            <div className="w-full aspect-[16/9] overflow-hidden rounded-lg mb-4 bg-gray-100">
                                <img
                                    src={service.image}
                                    alt={service.alt || service.title}
                                    className={`w-full h-full object-cover  ${service.imagePosition || ''}`}
                                />
                            </div>

                            {/* Content */}
                            <div className="px-0.5 pb-1">
                                <h3 className="text-lg font-bold text-[#142334]">
                                    {service.title}
                                </h3>
                                <p className="mt-1.5 text-sm text-[#5a6b7c] leading-normal">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default KidsServicesSection;