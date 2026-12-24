
import React from "react";
import heroCusotmerApp from "../../../../../src/assets/web Images/Hero image/heroimage.webp";

const defaultData = {
    badge: "",
    title: "Define Your Birthday Coverage",

    description:
        "Compare relevant providers based on event hours, photo and video coverage, and agreed deliverables.",

    buttons: [
        {
            text: "Get Birthday Photography Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            text: "Open Utshob App",
            variant: "secondary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
    ],

    image: heroCusotmerApp,
    imageAlt: "Utshob app for birthday photography quotations",
    imageTitle: "Define Your Birthday Photography Coverage",
    imageAspectRatio: "5/4",
    imagePosition: "left",
};

const BirthdayCoverageCTA = ({ data = {} }) => {
    const content = { ...defaultData, ...data };

    const imageLeft = content.imagePosition !== "right";

    return (
        <section
            className={`w-full overflow-hidden ${
                imageLeft ? "bg-[#FFF1F6]" : "bg-[#ECF8FF]"
            }`}
        >
            <div
                className={`mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-4 py-8 sm:px-5 sm:py-12 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:px-0 lg:py-14 ${
                    imageLeft ? "" : "lg:flex-row-reverse"
                }`}
            >
                {/* Image */}
                <div className="flex w-full min-w-0 justify-center lg:w-1/2 lg:justify-start">
                    {content.image && (
                        <img
                            src={content.image}
                            alt={content.imageAlt}
                            title={content.imageTitle}
                            loading="lazy"
                            className="block h-auto w-full max-w-[420px] object-contain lg:max-w-none"
                            style={{
                                aspectRatio: content.imageAspectRatio,
                            }}
                        />
                    )}
                </div>

                {/* Content */}
                <div className="flex w-full min-w-0 lg:w-1/2">
                    <div className="w-full max-w-[560px]">
                        {content.badge && (
                            <p className="mb-3 inline-flex rounded-full bg-[#FCE0EC] px-3 py-1.5 text-xs font-bold tracking-wider text-[#CC0166]">
                                {content.badge}
                            </p>
                        )}

                        <h2 className="text-2xl font-bold leading-tight text-[#252B36] sm:text-3xl">
                            {content.title}
                        </h2>

                        {content.description && (
                            <p className="mt-3 text-sm leading-6 text-[#747B87] sm:text-[17px]">
                                {content.description}
                            </p>
                        )}

                        {content.buttons?.length > 0 && (
                            <div className="mt-5 flex max-w-[320px] flex-col gap-2.5">
                                {content.buttons.map((button, index) => (
                                    <a
                                        key={`${button.text}-${index}`}
                                        href={button.link || "#"}
                                        target={
                                            button.link?.startsWith("http")
                                                ? "_blank"
                                                : undefined
                                        }
                                        rel={
                                            button.link?.startsWith("http")
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className={`flex min-h-[46px] w-full items-center justify-center rounded-lg border px-5 py-3 text-center text-sm font-semibold transition duration-200 ${
                                            button.variant === "secondary"
                                                ? "border-[#CC0166] bg-white text-[#CC0166] hover:bg-[#FFF1F6]"
                                                : "border-[#E62E77] bg-[#E62E77] text-white hover:bg-[#CC0166]"
                                        }`}
                                    >
                                        {button.text}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BirthdayCoverageCTA;
