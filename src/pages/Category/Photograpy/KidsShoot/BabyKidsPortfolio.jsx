
import React from "react";

const defaultPortfolioItems = [
    {
        id: 1,
        title: "Newborn photoshoot",
        image: "/images/bbyshoot/kids.webp",
        alt: "Newborn baby photoshoot",
    },
    {
        id: 2,
        title: "Baby portrait",
        image: "/images/bbyshoot/baby-portrait.webp",
        alt: "Baby portrait photography",
    },
    {
        id: 3,
        title: "Kids outdoor photoshoot",
        image: "/images/bbyshoot/kids-lough.webp",
        alt: "Kids outdoor photoshoot",
    },
    {
        id: 4,
        title: "Kids indoor portrait",
        image: "/images/bbyshoot/kids-indoor.webp",
        alt: "Kids indoor portrait photography",
    },
    {
        id: 5,
        title: "Family baby photograph",
        image: "/images/bbyshoot/kids-shoot-hero.webp",
        alt: "Family baby photography",
    },
    {
        id: 6,
        title: "Sibling photoshoot",
        image: "/images/bbyshoot/sibling.webp",
        alt: "Sibling photoshoot",
    },
];

const BabyKidsPortfolio = ({
    heading = "Baby & Kids Portfolio",
    subheading = "Explore photography styles and relevant work examples.",
    items = defaultPortfolioItems,
    note = "Illustrative photography examples. Compare verified provider portfolios in the Utshob app.",
}) => {
    return (
        <section className="w-full">
            <div className="w-full">

                {/* Section Header */}
                <header className="mb-5">
                    <h2 className="text-xl font-bold tracking-normal text-[#252B36] sm:text-3xl">
                        {heading}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[#64748b] sm:text-base">
                        {subheading}
                    </p>
                </header>

                {/* Portfolio Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, index) => (
                        <article
                            key={item.id || index}
                            style={{
                                animationDelay: `${index * 130}ms`,
                            }}
                            className="
                                group
                                overflow-hidden
                                rounded-xl
                                border border-[#e5e7eb]
                                bg-white
                                p-2
                           
                                opacity-0
                                motion-safe:animate-[portfolioRise_800ms_ease-out_forwards]
                                motion-reduce:opacity-100
                                will-change-[transform,opacity]
                               
                                duration-300
                           
                            "
                        >
                            {/* Image */}
                            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#f8f8f8]">
                                <img
                                    src={item.image}
                                    alt={item.alt || item.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="
                                        h-full
                                        w-full
                                        object-cover
                                        transition-transform
                                        duration-500
                                        ease-out
                                        group-hover:scale-105
                                         object-[center_35%]
                                    "
                                />
                            </div>

                            {/* Title */}
                            <h3 className="px-0.5 pb-0.5 pt-2 text-[15px] font-semibold text-[#252B36]">
                                {item.title}
                            </h3>
                        </article>
                    ))}
                </div>

                {/* Footer Note */}
                {note && (
                    <p className="mt-4 text-xs leading-relaxed text-[#64748b] sm:text-sm">
                        {note}
                    </p>
                )}
            </div>
        </section>
    );
};

export default BabyKidsPortfolio;
