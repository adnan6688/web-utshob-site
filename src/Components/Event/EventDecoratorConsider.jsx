
import React, { useEffect, useRef, useState } from "react";
import { MdCheck } from "react-icons/md";
import "./../../style/EventDecoratorConsider.css";

const EventDecoratorConsider = ({
    title = "What to Consider Before Choosing an Event Decorator",
    subtitle = "Before selecting an event decorator, compare more than the quotation amount.",
    label = "Look at:",
    footerNote = "The right provider is the one that best matches your requirement, not necessarily the one offering the lowest price.",
    categories = [
        {
            id: 1,
            categoryTitle: "Style & quality",
            bgColor: "bg-[#F8F9FA]",
            items: [
                "Previous work and portfolio",
                "Proposed decoration style",
                "Flowers and other materials",
                "Lighting requirements",
            ],
        },
        {
            id: 2,
            categoryTitle: "Scope & setup",
            bgColor: "bg-[#FFF0F5]",
            items: [
                "What is included in the quotation",
                "What is excluded",
                "Venue and available setup space",
            ],
        },
        {
            id: 3,
            categoryTitle: "Trust & timing",
            bgColor: "bg-[#F8F9FA]",
            items: [
                "Customer ratings and reviews",
                "Setup and installation responsibility",
                "Event date and provider availability",
            ],
        },
    ],
}) => {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`consider-section ${
                visible ? "consider-visible" : ""
            }`}
        >
            <div>
                {/* Header */}
                <div className="consider-header mb-8">
                    <h2 className="text-2xl sm:text-3xl leading-[42px] font-bold text-[#111318] mb-3">
                        {title}
                    </h2>

                    <p className="text-[#59606C] text-base mb-6">
                        {subtitle}
                    </p>
                </div>

                {/* Label */}
                <p className="consider-label text-[#59606C] text-base mb-3">
                    {label}
                </p>

                {/* Category Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 items-stretch">
                    {categories.map((cat, index) => (
                        <div
                            key={cat.id || index}
                            style={{
                                "--category-index": index,
                            }}
                            className={`consider-card ${cat.bgColor} rounded-2xl p-6 sm:p-8 border border-[#E2E6EB] flex flex-col justify-start`}
                        >
                            {/* Category Title */}
                            <div className="mb-6">
                                <span className="consider-category-title text-[#E62E77] font-bold text-sm tracking-normal block mb-1">
                                    {cat.categoryTitle}
                                </span>

                                <div className="consider-accent-line w-10 h-[3px] bg-[#E62E77] rounded-full" />
                            </div>

                            {/* Checklist */}
                            <ul className="space-y-4">
                                {cat.items.map((item, idx) => (
                                    <li
                                        key={idx}
                                        style={{
                                            "--item-index": idx,
                                        }}
                                        className="consider-list-item flex items-start gap-3"
                                    >
                                        <span className="consider-check flex-shrink-0 w-6 h-6 bg-[#E62E77] text-white rounded-full flex items-center justify-center mt-0.5">
                                            <MdCheck />
                                        </span>

                                        <span className="text-[#111318] font-medium text-sm leading-5">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                {footerNote && (
                    <p className="consider-footer text-[#59606C] text-sm">
                        {footerNote}
                    </p>
                )}
            </div>
        </section>
    );
};

export default EventDecoratorConsider;
