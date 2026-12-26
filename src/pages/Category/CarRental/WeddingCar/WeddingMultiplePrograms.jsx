
import React from "react";

const defaultContent = {
    title: "One Wedding, Multiple Programs",

    subtitle:
        "Your Holud, Wedding and Reception do not have to use the same transportation plan.",

    exampleLabel: "For example:",

    programs: [
        {
            number: "01",
            title: "Holud",
            description: "Noah / HiAce for family",
            bgColor: "bg-white",
        },
        {
            number: "02",
            title: "Wedding",
            description: "Groom’s Sedan or Luxury Car + guest vehicles",
            bgColor: "bg-[#FFF0F6]",
        },
        {
            number: "03",
            title: "Reception",
            description: "Separate vehicles, route and timing",
            bgColor: "bg-white",
        },
    ],

    note:
        "Each requirement can be structured according to the actual program.",
};

export default function WeddingMultiplePrograms({
    title = defaultContent.title,
    subtitle = defaultContent.subtitle,
    exampleLabel = defaultContent.exampleLabel,
    programs = defaultContent.programs,
    note = defaultContent.note,
}) {
    return (
        <section className="">
            <div className="w-full">

                {/* Heading */}
                {title && (
                    <h2 className="text-[22px] font-extrabold leading-tight text-[#202536] sm:text-[26px] lg:text-[28px]">
                        {title}
                    </h2>
                )}

                {/* Subtitle */}
                {subtitle && (
                    <p className="mt-2 text-[12px] leading-relaxed text-[#707782] sm:text-sm">
                        {subtitle}
                    </p>
                )}

                {/* Example Label */}
                {exampleLabel && (
                    <p className="mt-5 text-[12px] text-[#707782] sm:text-sm">
                        {exampleLabel}
                    </p>
                )}

                {/* Program Cards */}
                {programs?.length > 0 && (
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                        {programs.map((program, index) => (
                            <article
                                key={program.number || index}
                                className={`flex min-w-0 flex-col justify-center rounded-xl border border-[#E9EDF1] px-4 py-4 sm:min-h-[88px] sm:px-4 sm:py-3 ${program.bgColor || "bg-white"}`}
                            >
                                <span className="text-[9px] font-extrabold text-[#D61F68]">
                                    {program.number}
                                </span>

                                {program.title && (
                                    <h3 className="mt-2 text-[15px] font-extrabold leading-tight text-[#202536] sm:text-base">
                                        {program.title}
                                    </h3>
                                )}

                                {program.description && (
                                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#707782] sm:text-xs">
                                        {program.description}
                                    </p>
                                )}
                            </article>
                        ))}
                    </div>
                )}

                {/* Bottom Note */}
                {note && (
                    <p className="mt-4 text-[11px] font-bold leading-relaxed text-[#252B36] sm:text-xs">
                        {note}
                    </p>
                )}
            </div>
        </section>
    );
}
