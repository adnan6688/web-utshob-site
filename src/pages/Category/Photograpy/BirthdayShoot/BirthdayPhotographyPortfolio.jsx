
import React from "react";

const defaultData = {
    title: "Birthday Photography Portfolio",

    subtitle:
        "Explore the types of birthday moments you may want captured. Illustrative examples shown; compare verified provider work in the Utshob app.",

    columns: 3,

    border: "border border-[#E3E7EB]",

    items: [
        {
            title: "Birthday child portrait",
            image: "/images/birthdayShoot/birthday-child-portrait.webp",
            imageAlt: "Birthday child portrait photography",
        },
        {
            title: "Cake-cutting photography",
            image: "/images/birthdayShoot/birthday-cake-cutting.webp",
            imageAlt: "Birthday cake-cutting photography",
        },
        {
            title: "Birthday family photo",
            image: "/images/birthdayShoot/birthday-family-photo.webp",
            imageAlt: "Birthday family group photography",
        },
        {
            title: "Birthday candid",
            image: "/images/birthdayShoot/birthday-candid.webp",
            imageAlt: "Birthday candid moment photography",
        },
        {
            title: "Birthday stage photo",
            image: "/images/birthdayShoot/birthday-stage.webp",
            imageAlt: "Birthday stage and decoration photography",
        },
        {
            title: "Birthday video shoot",
            image: "/images/birthdayShoot/birthday-video-shoot.webp",
            imageAlt: "Birthday event videography",
        },
    ],
};

export default function BirthdayPhotographyPortfolio({
    data = {},
    styles = {},
}) {
    const content = {
        ...defaultData,
        ...data,
    };


    return (
        <section className={``}>
            <div>
                {/* Heading */}
                <div className="mb-5">
                    <h2
                        className={`mb-3 text-xl font-bold leading-normal text-[#202536] sm:text-2xl lg:text-3xl ${
                            styles.title || ""
                        }`}
                    >
                        {content.title}
                    </h2>

                    {content.subtitle && (
                        <p
                            className={`text-xs leading-6 text-[#747B87] sm:text-[15px] ${
                                styles.subtitle || ""
                            }`}
                        >
                            {content.subtitle}
                        </p>
                    )}
                </div>

                {/* Portfolio Grid */}
                <div
                    className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3"
            
                >
                    {content.items?.map((item, index) => (
                        <div
                            key={`${item.title}-${index}`}
                            className={`min-w-0 overflow-hidden rounded-xl bg-white p-2 t duration-300  ${
                                content.border || ""
                            } ${styles.card || ""}`}
                        >
                            {/* Image */}
                            <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#F3F4F6]">
                                <img
                                    src={item.image}
                                    alt={item.imageAlt || item.title}
                                    title={item.title}
                                    loading="lazy"
                                    className={`h-full w-full object-cover transition-transform duration-300 hover:scale-105 ${
                                        styles.image || ""
                                    }`}
                                />
                            </div>

                            {/* Image Title */}
                            <p
                                className={`mt-2 text-xs font-semibold leading-5 text-[#202B3C] sm:text-[15px] ${
                                    styles.itemTitle || ""
                                }`}
                            >
                                {item.title}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
