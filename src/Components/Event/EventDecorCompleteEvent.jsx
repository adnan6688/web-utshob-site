
import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import "./../../style/EventDecorCompleteEvent.css";

const EventDecorCompleteEvent = ({
    title = "Complete Your Event in One App",
    // buttonText = "Explore All Event Services",
    services = [
        {
            id: 1,
            title: "Photography & Videography",
            description: "Find photography and videography services for weddings, birthdays, corporate events and other occasions.",
            image: "/images/photo/memories.webp",
            imageAlt: "Photography and videography services",
            placeholderBg: "bg-[#FFF0F5]",
            link: '/photography-videography'
        },
        {
            id: 2,
            title: "Car Rental",
            description: "Find vehicles for wedding and event transportation.",
            image: "/images/car/car.webp",
            imageAlt: "Wedding and event car rental",
            placeholderBg: "bg-[#F0F8FF]",
            link: "/car-rental"
        },
        {
            id: 3,
            title: "Cake",
            description: "Explore cakes for birthdays, holud and other celebrations.",
            image: "/images/cake/cake.webp",
            imageAlt: "Event and birthday cakes",
            placeholderBg: "bg-[#FFF0F5]",
            link: "/cake"
        },
        {
            id: 4,
            title: "Rides & Band Party",
            description: "Find horse carriage, palki, band party and other traditional event services.",
            image: "/images/band/bandParty.webp",
            imageAlt: "Rides and band party services",
            placeholderBg: "bg-[#F0F8FF]",
            link: "palki-rides-bands/"
        },
        {
            id: 5,
            title: "Event Rental & Support",
            description: "Find lighting, sound systems, projectors, furniture, pandal and other event support services.",
            image: "/images/event/evenRental.webp",
            imageAlt: "Event rental and support services",
            placeholderBg: "bg-[#FFF0F5]",
            link: "event-rental"
        },
        {
            id: 6,
            title: "Catering & Food",
            description: "Professional catering services, buffet arrangements, and traditional menu packages for your guests.",
            image: "/images/event/wedding-stage.png",
            imageAlt: "Event catering and food services",
            placeholderBg: "bg-[#F0F8FF]",
            link: ""
        },
        {
            id: 7,
            title: "Sound & DJ System",
            description: "High-end audio setups, live DJ gear, microphones, and stage speakers for ultimate entertainment.",
            image: "/images/event/wedding-stage.png",
            imageAlt: "Sound and DJ system for events",
            placeholderBg: "bg-[#FFF0F5]",
            link: ""
        },
        {
            id: 8,
            title: "Fireworks & Lighting",
            description: "Cold pyro, fairy lights, colorful spotlights, and stunning entrance fireworks to glow up your event.",
            image: "/images/event/wedding-stage.png",
            imageAlt: "Event fireworks and lighting",
            placeholderBg: "bg-[#F0F8FF]",
            link: ""
        },
        {
            id: 9,
            title: "Makeup & Styling",
            description: "Expert bridal makeup artists, party styling, and grooming services for your special day.",
            image: "/images/event/wedding-stage.png",
            imageAlt: "Bridal makeup and styling services",
            placeholderBg: "bg-[#FFF0F5]",
            link: ""
        },
        {
            id: 10,
            title: "Invitation & Printing",
            description: "Custom digital invitations, physical card printing, banners, and personalized welcome boards.",
            image: "/images/event/wedding-stage.png",
            imageAlt: "Event invitation and printing services",
            placeholderBg: "bg-[#F0F8FF]",
            link: ""
        },
    ],
}) => {
    const initialDisplayCount = 5;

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
            { threshold: 0.12 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`complete-event-section  ${isVisible ? "is-visible" : ""}`}
        >
            {/* Section Header */}
            <div className="complete-event-header">
                <div className="complete-event-heading-wrap">
                    <span className="complete-event-eyebrow">
                        EVERYTHING FOR YOUR EVENT
                    </span>

                    <h2 className="complete-event-title">
                        {title}
                    </h2>
                </div>

                <span className="complete-event-header-line" />
            </div>

            {/* Services Grid */}
            <div className="complete-event-grid ">
                {services.slice(0, 5).map((service, index) => (
                    <article
                        key={service.id}
                        className="complete-event-card"
                        style={{ "--card-index": index }}
                    >
                        <div className="complete-event-image-wrap">
                            <div
                                className={`complete-event-image ${service.placeholderBg}`}
                            >
                                <img
                                    src={service.image}
                                    alt={service.imageAlt || service.title}
                                    width="800"
                                    height="600"
                                    loading="lazy"
                                    decoding="async"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                />
                            </div>


                        </div>

                        <div className="complete-event-content">
                            <h3 className="complete-event-card-title">
                                {service.title}
                            </h3>

                            <p className="complete-event-description">
                                {service.description}
                            </p>

                            {service.link && (
                                <div className="complete-event-link-wrap">
                                    <a
                                        href={service.link}
                                        aria-label={`Explore ${service.title}`}
                                        className="complete-event-link"
                                    >
                                        <span>Explore</span>

                                        <span className="complete-event-arrow">
                                            <FaArrowRight />
                                        </span>
                                    </a>
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </div>

            {/* Show More / Less Button */}
            {services.length > initialDisplayCount && ""}
        </section>
    );
};

export default EventDecorCompleteEvent;
