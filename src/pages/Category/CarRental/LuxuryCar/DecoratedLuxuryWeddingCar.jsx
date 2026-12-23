
import React, { useEffect, useRef, useState } from "react";

const defaultContent = {
    title: "Decorated Luxury Wedding Car",

    description:
        "Request a decorated luxury wedding car for the groom, bride or wedding arrival. Specify your preferred vehicle and floral decoration when submitting the requirement.",

    requirements: [
        "Decoration required? Yes / No",
        "Preferred decoration style & colors",
        "Vehicle-ready time",
        "Additional preparation time",
    ],

    note:
        "Compare the complete vehicle and decoration quotation, and confirm the decoration design and readiness time before booking.",

    image: "/images/car/decorated-luxury-wedding-car.webp",

    imageAlt:
        "Decorated white luxury BMW wedding car with floral decoration",

    imageTitle: "Decorated Luxury Wedding Car",
};

export default function DecoratedLuxuryWeddingCar({
    content = {},
    styles = {},
}) {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    const data = {
        ...defaultContent,
        ...content,
    };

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
            {
                threshold: 0.12,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="w-full overflow-hidden"
        >
            <div className="grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">

                {/* Left Content */}
                <div
                    className={`flex h-full min-w-0 flex-col justify-center transition-all duration-700 ease-out ${visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-5 opacity-0"
                        }`}>

                    {/* Title */}
                    {data.title && (
                        <h2
                            className={`text-xl font-bold leading-relaxed text-[#202536] sm:text-3xl ${styles.title || ""}`}
                        >
                            {data.title}
                        </h2>
                    )}

                    {/* Description */}
                    {data.description && (
                        <p
                            className={`mt-3 text-sm leading-[1.75] text-[#747B87] transition-all duration-700 ease-out sm:text-[17px] ${styles.description || ""}`}
                            style={{
                                transitionDelay: "100ms",
                            }}
                        >
                            {data.description}
                        </p>
                    )}

                    {/* Requirements Grid */}
                    {data.requirements?.length > 0 && (
                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">

                            {data.requirements.map((item, index) => (
                                <div
                                    key={`${item}-${index}`}
                                    className={`flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-3 py-3 text-sm font-semibold leading-relaxed text-[#343945] shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.06)] sm:text-[16px] ${visible
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-5 opacity-0"
                                        } ${styles.requirement || ""}`}
                                    style={{
                                        transitionDelay: `${180 + index * 110}ms`,
                                    }}
                                >
                                    <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#E62E77]" />

                                    <span>{item}</span>
                                </div>
                            ))}

                        </div>
                    )}

                    {/* Bottom Note */}
                    {data.note && (
                        <p
                            className={`mt-5 text-sm leading-[1.75] text-[#747B87] transition-all duration-700 ease-out sm:text-[17px] ${visible
                                ? "translate-y-0 opacity-100"
                                : "translate-y-5 opacity-0"
                                } ${styles.note || ""}`}
                            style={{
                                transitionDelay: "550ms",
                            }}
                        >
                            {data.note}
                        </p>
                    )}

                </div>

                {/* Right Image */}
                {data.image && (
                    <div
                        className={`relative aspect-[5/3] w-full min-w-0 overflow-hidden rounded-xl bg-[#E9EAED] transition-all duration-1000 ease-out ${visible
                            ? "translate-x-0 scale-100 opacity-100"
                            : "translate-x-5 scale-[0.96] opacity-0"
                            } ${styles.imageWrapper || ""}`}
                    >
                        <img
                            src={data.image}
                            alt={
                                data.imageAlt ||
                                data.title ||
                                "Luxury wedding car"
                            }
                            title={data.imageTitle || data.title}
                            loading="lazy"
                            className={`h-full w-full rounded-xl object-cover transition-transform duration-700 ease-out hover:scale-105 ${styles.image || ""}`}
                        />
                    </div>
                )}

            </div>
        </section>
    );
}
