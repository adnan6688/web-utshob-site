
import React, { useEffect, useRef, useState } from "react";
import "./../../../style/PalkiServicesSection.css";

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

    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.12,
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`palki-services-section ${
                isVisible ? "palki-section-visible" : ""
            }`}
        >
            <div className="palki-services-container">

                {/* Section Heading */}
                <div className="palki-section-heading">

                    <h2 className="palki-section-title">
                        {title}
                    </h2>

                    <p className="palki-section-subtitle">
                        {subtitle}
                    </p>
                </div>

                {/* Service Cards */}
                <div className="palki-services-grid">
                    {services.map((service, index) => (
                        <article
                            key={`${service.title}-${index}`}
                            className={`palki-service-card ${
                                index % 2 === 0
                                    ? "palki-card-left"
                                    : "palki-card-right"
                            }`}
                            style={{
                                "--card-index": index,
                            }}
                        >
                            {/* Image */}
                            <div className="palki-card-image-wrap">
                                <div className="palki-card-image">
                                    <img
                                        src={service.image}
                                        alt={service.alt}
                                        loading={index < 3 ? "eager" : "lazy"}
                                        decoding="async"
                                    />
                                </div>

          
                            </div>

                            {/* Content */}
                            <div className="palki-card-content">

                                <h3 className="palki-card-title">
                                    {service.title}
                                </h3>

                                <p className="palki-card-description">
                                    {service.description}
                                </p>

                                <div className="palki-card-bottom">
                                    <span className="palki-card-indicator" />
                                </div>

                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
