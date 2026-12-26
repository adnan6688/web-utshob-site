
import React from "react";
import { ArrowUpRight } from "lucide-react";

const defaultWeddingVehicles = {
    title: "Choose the Wedding Vehicles You Need",

    cards: [
        {
            id: "groom",
            badge: "GROOM",
            title: "Groom’s Car",
            description:
                "Request a preferred Sedan or Luxury Car for the groom.",
            details:
                "If you have a model preference, specify it. If not, partners can propose suitable available vehicles.",
            bgColor: "bg-white",
            borderColor: "border-[#E9E9ED]",
        },
        {
            id: "family",
            badge: "FAMILY",
            title: "Bride & Family Transportation",
            description:
                "Sedan, Noah or other relevant vehicles can be requested according to the number of passengers and transport plan.",
            details: "",
            bgColor: "bg-[#EEF8FF]",
            borderColor: "border-[#DDECF7]",
        },
        {
            id: "guests",
            badge: "GUESTS",
            title: "Wedding Guest Transportation",
            description:
                "For larger guest groups, use Noah, HiAce, Bus / Minibus or a combination of vehicles.",
            details: "",
            bgColor: "bg-[#FFF9E9]",
            borderColor: "border-[#F1E9D4]",
        },
        {
            id: "premium",
            badge: "PREMIUM",
            title: "Luxury Wedding Car",
            description:
                "If you specifically want a premium vehicle such as a Prado, Mercedes-Benz or BMW, explore Luxury Car Rental and include the wedding requirement.",
            details: "",
            bgColor: "bg-white",
            borderColor: "border-[#E9E9ED]",
        },
        {
            id: "decoration",
            badge: "DECORATION",
            title: "Decorated Wedding Car",
            description:
                "If the Groom’s Car or another wedding car needs decoration, define the decoration requirement and additional preparation time.",
            details: "",
            button: {
                label: "Explore Decorated Wedding Car",
                href: "/car-rental/decoratore-car-rental",
            },
            bgColor: "bg-[#FFF0F6]",
            borderColor: "border-[#F5DCE8]",
        },
    ],
};

export default function WeddingVehicleOptions({
    title = defaultWeddingVehicles.title,
    cards = defaultWeddingVehicles.cards,
}) {
    return (
        <section className="">
            <div className="w-full">

                {/* Section Heading */}
                {title && (
                    <h2 className="mb-4 text-xl font-extrabold leading-tight text-[#202536] sm:mb-5 sm:text-3xl">
                        {title}
                    </h2>
                )}

                {/* Vehicle Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {cards.map((card) => (
                        <article
                            key={card.id}
                            className={`flex min-w-0 flex-col rounded-xl border p-3.5 transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-4 ${card.bgColor || "bg-white"} ${card.borderColor || "border-[#E9E9ED]"}`}
                        >
                            {/* Badge */}
                            {card.badge && (
                                <span className="mb-2 text-[10px] font-bold text-[#D61F68] sm:text-[11px]">
                                    {card.badge}
                                </span>
                            )}

                            {/* Title */}
                            {card.title && (
                                <h3 className="text-base font-extrabold leading-snug text-[#202536] sm:text-[21px]">
                                    {card.title}
                                </h3>
                            )}

                            {/* Description */}
                            {card.description && (
                                <p className="mt-2 text-sm leading-[1.6] text-[#68717C] sm:text-[15px]">
                                    {card.description}
                                </p>
                            )}

                            {/* Additional Details */}
                            {card.details && (
                                <p className="mt-2 text-same leading-[1.6] text-[#68717C] sm:text-[15px]">
                                    {card.details}
                                </p>
                            )}

                            {/* Optional Link */}
                            {card.button?.label && card.button?.href && (
                                <a
                                    href={card.button.href}
                                    className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#D61F68] bg-white px-3 py-2 text-sm font-bold text-[#D61F68] transition hover:bg-[#D61F68] hover:text-white sm:text-[15px]"
                                >
                                    {card.button.label}
      
                                </a>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
