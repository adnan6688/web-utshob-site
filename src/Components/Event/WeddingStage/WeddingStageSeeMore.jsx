
import React from "react";
import Button from "../../Shared/Button";

const defaultData = {
    title: "See More Wedding Stage Designs in the Utshob App",

    description:
        "The website shows only a selected collection. Explore more wedding stage designs and provider portfolios in the Utshob app, or upload your own design if you cannot find the setup you want.",

    buttonText: "See More Designs in App",

    appUrl:
        "https://play.google.com/store/apps/details?id=xyz.Utshob",
};

export default function WeddingStageSeeMore({ data = {} }) {
    const {
        title = defaultData.title,
        description = defaultData.description,
        buttonText = defaultData.buttonText,
        appUrl = defaultData.appUrl,
    } = data;

    return (
        <section className="">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="">
                    <h2 className="text-xl sm:text-[28px] font-bold text-[#111318] mb-2">
                        {title}
                    </h2>

                    <p className="text-[15px] max-w-3xl leading-[145%] text-[#5E6878]">
                        {description}
                    </p>
                </div>

                <div className="flex-shrink-0">
                    <Button
                        type="button"
                        onClick={() => window.open(appUrl, "_blank", "noopener,noreferrer")}
                        className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold py-3 px-6 rounded-lg shadow-sm"
                    >
                        {buttonText}
                    </Button>
                </div>
            </div>
        </section>
    );
}
