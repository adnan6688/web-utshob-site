
import { ArrowRight } from "lucide-react";
import React from "react";

const defaultWeddingTransportData = {
    badge: "WEDDING TRANSPORT PARENT HUB",

    title: "Wedding Car Rental in Dhaka & Bangladesh",

    subtitle:
        "Arrange the vehicle or complete transportation plan your wedding actually needs.",

    paragraphs: [
        "Request a Groom’s Car, Sedan, Luxury Car, Noah, HiAce, Bus / Minibus or multiple vehicles together for the groom, bride, family members and guests.",

        "For weddings with several programs, you can define separate vehicle, route and timing requirements for Holud, Wedding and Reception.",

        "Relevant partners can bid against the requirement and propose vehicles they can actually provide. Compare the vehicle, model, exterior and interior photos, quotation price, partner rating and reviews before choosing.",
    ],

    processSteps: [
        "Define Your Wedding Transport Requirement",
        "Relevant Partners Bid",
        "Compare",
        "Book",
    ],

    buttonText: "Get Wedding Car Quotations in the App",

    buttonLink: "https://play.google.com/store/apps/details?id=xyz.Utshob",

    proofBadge: "ACTUAL PROPOSAL PROOF",

    proofTitle: "Compare the Vehicle Partners Can Actually Provide",

    proofImage: "/images/car/decorated-sedan-car.webp",

    proofImageAlt: "Decorated wedding car for wedding transportation",

    proofItems: [
        "Proposed vehicle",
        "Model",
        "Exterior photos",
        "Interior photos",
        "Quotation price",
        "Rating & reviews",
    ],
};

export default function WeddingTransportHero({
    badge = defaultWeddingTransportData.badge,
    title = defaultWeddingTransportData.title,
    subtitle = defaultWeddingTransportData.subtitle,
    paragraphs = defaultWeddingTransportData.paragraphs,
    processSteps = defaultWeddingTransportData.processSteps,
    buttonText = defaultWeddingTransportData.buttonText,
    buttonLink = defaultWeddingTransportData.buttonLink,
    proofBadge = defaultWeddingTransportData.proofBadge,
    proofTitle = defaultWeddingTransportData.proofTitle,
    proofImage = defaultWeddingTransportData.proofImage,
    proofImageAlt = defaultWeddingTransportData.proofImageAlt,
    proofItems = defaultWeddingTransportData.proofItems,
}) {
    return (
        <section className="">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8 xl:gap-10">

                {/* Left Content */}
                <div className="min-w-0">
                    {badge && (
                        <span className="inline-flex rounded-full bg-[#FFF0F6] px-3 py-1 text-[9px] font-extrabold tracking-normal text-[#D61F68] sm:text-[10px]">
                            {badge}
                        </span>
                    )}

                    {title && (
                        <h1 className="mt-3 text-[30px] font-extrabold leading-[1.15] tracking-normal text-[#171B2B] sm:text-3xl ">
                            {title}
                        </h1>
                    )}

                    {subtitle && (
                        <p className="mt-4 text-[14px] font-bold leading-relaxed text-[#252B36] sm:text-[19px]">
                            {subtitle}
                        </p>
                    )}

                    {paragraphs?.length > 0 && (
                        <div className="mt-4 space-y-3">
                            {paragraphs.map((paragraph, index) => (
                                <p
                                    key={index}
                                    className="text-sm leading-[1.7] text-[#5E6878] sm:text-[18px]"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    )}

                    {processSteps?.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[12px] font-bold leading-relaxed text-[#C91D61] sm:text-sm">
                            {processSteps.map((step, index) => (
                                <React.Fragment key={index}>
                                    <span>{step}</span>

                                    {index !== processSteps.length - 1 && (
                                        <ArrowRight
                                            size={13}
                                            strokeWidth={2.5}
                                            className="shrink-0"
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    )}

                    {buttonText && buttonLink && (
                        <a
                            target="_blank"
                            href={buttonLink}
                            className="mt-4 inline-flex w-full sm:w-auto min-h-10 items-center justify-center rounded-lg bg-[#D61F68] px-4 py-2.5 text-center text-[11px] font-bold text-white transition-colors duration-200 hover:bg-[#B91555] sm:text-xs"
                        >
                            {buttonText}
                        </a>
                    )}
                </div>

                {/* Right Proof Card */}
                <div className="min-w-0 rounded-2xl border border-[#EEF0F3] bg-[#F5F6F8] p-3.5 sm:p-4 lg:p-3.5 xl:p-4">
                    {proofBadge && (
                        <span className="inline-flex rounded-full bg-white px-2.5 py-1 text-[12px] font-extrabold tracking-normal text-[#D61F68]">
                            {proofBadge}
                        </span>
                    )}

                    {proofTitle && (
                        <h2 className="mt-3 text-lg font-extrabold leading-tight text-[#202536] sm:text-[24px]">
                            {proofTitle}
                        </h2>
                    )}

                    {proofImage && (
                        <div className="mt-3 h-[170px] overflow-hidden rounded-xl bg-white sm:h-[220px] lg:h-[150px] xl:h-[170px]">
                            <img
                                src={proofImage}
                                alt={proofImageAlt}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover object-center"
                            />
                        </div>
                    )}

                    {proofItems?.length > 0 && (
                        <div className="mt-3 grid grid-cols-2 gap-2">
                            {proofItems.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex min-h-[62px] flex-col justify-center rounded-xl border border-[#E7E9ED] bg-white px-3 py-2 sm:min-h-[68px]"
                                >
                                    <span className="mb-1.5 w-fit rounded-full bg-[#FFF0F6] px-2 py-0.5 text-[12px] font-extrabold tracking-normal text-[#D61F68]">
                                        PROOF
                                    </span>

                                    <p className="text-[13px] font-semibold leading-relaxed text-[#252B36] sm:text-[13px]">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
