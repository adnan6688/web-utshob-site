
import React, { useEffect, useRef, useState } from "react";

const defaultContent = {
    title: "Decorated Sedan Car Rental",

    description: [
        "Rent a decorated Sedan for a wedding or Groom’s Car. Request your preferred Axio or Premio, flower design, ribbon colours and the preparation time you need.",

        "Share your wedding date, pickup route and decoration reference to receive quotations for the car and decoration together. Compare vehicle photos, decoration examples, reviews and partner quotations before booking.",
    ],

    button: {
        label: "Get Decorated Sedan Quotations",
        link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
    },

    image: "/images/car/decorated-sedan-car.webp",
    imageAlt:
        "Decorated white Sedan wedding car with floral heart decoration and pink ribbons",
    imageTitle: "Decorated Sedan Car Rental - Utshob.xyz",

    // Image position: left or right
    imagePosition: "left",
};

export default function DecoratedSedanCar({
    content = {},
    styles = {},
    className = "",
}) {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    const data = {
        ...defaultContent,
        ...content,
        button: {
            ...defaultContent.button,
            ...(content.button || {}),
        },
    };

    const imageFirst = data.imagePosition !== "right";

    useEffect(() => {
        const element = sectionRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`w-full overflow-hidden ${className}`}
        >
            <div className="grid w-full grid-cols-1 items-center gap-5 md:grid-cols-2 md:gap-6 lg:gap-8">

                {/* Image */}
                {data.image && (
                    <div
                        className={`relative aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#FFF1F6] transition-all duration-700 ease-out ${
                            visible
                                ? "translate-x-0 opacity-100"
                                : imageFirst
                                  ? "-translate-x-5 opacity-0"
                                  : "translate-x-5 opacity-0"
                        } ${imageFirst ? "md:order-1" : "md:order-2"} ${
                            styles.imageWrapper || ""
                        }`}
                    >
                        <img
                            src={data.image}
                            alt={data.imageAlt || data.title}
                            title={data.imageTitle || data.title}
                            loading="lazy"
                            className={`h-full w-full object-cover transition-transform duration-700 hover:scale-105 ${
                                styles.image || ""
                            }`}
                        />
                    </div>
                )}

                {/* Content */}
                <div
                    className={`flex min-w-0 flex-col justify-center transition-all duration-700 ease-out ${
                        visible
                            ? "translate-x-0 opacity-100"
                            : imageFirst
                              ? "translate-x-5 opacity-0"
                              : "-translate-x-5 opacity-0"
                    } ${imageFirst ? "md:order-2" : "md:order-1"} ${
                        styles.content || ""
                    }`}
                >
                    {data.title && (
                        <h2
                            className={`text-xl font-bold leading-tight text-[#202937] sm:text-3xl ${
                                styles.title || ""
                            }`}
                        >
                            {data.title}
                        </h2>
                    )}

                    {data.description?.map((paragraph, index) => (
                        <p
                            key={index}
                            className={`mt-3 text-sm leading-[1.75] text-[#59606C] sm:text-[17px] ${
                                styles.description || ""
                            }`}
                        >
                            {paragraph}
                        </p>
                    ))}

                    {data.button?.label && data.button?.link && (
                        <div className="mt-5">
                            <a
                                href={data.button.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex min-h-10 items-center justify-center rounded-lg bg-[#E62E77] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#CC0166] hover:shadow-[0_6px_16px_rgba(230,46,119,0.22)] sm:text-sm ${
                                    styles.button || ""
                                }`}
                            >
                                {data.button.label}
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
