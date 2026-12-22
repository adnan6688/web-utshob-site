
import React from "react";
import mobile from "../../../../assets/web Images/Hero image/heroimage.webp";

const defaultData = {
  title: "Not Sure Whether You Need Noah or HiAce?",
  description:
    "Define your passenger and trip requirement first, then compare available options.",
  buttons: [
    {
      text: "Find Microbus Options in the App",
      appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
      variant: "primary",
    },
  ],
  imageAlt: "Utshob mobile app",
};

const MicrobusAppCTA = ({ data = {}, sectionClass = "" }) => {
  const content = {
    ...defaultData,
    ...data,
  };

  const buttons = content.buttons ?? defaultData.buttons;

  return (
    <div className="mb-4 overflow-hidden bg-[#E62E77]">
      <div
        className={`${sectionClass} flex flex-col items-center justify-between gap-6 py-8 sm:flex-row sm:py-10`}
      >
        {/* Content */}
        <div className="w-full sm:w-[65%]">
          <h2 className="mb-4 max-w-xl text-2xl font-bold leading-normal text-white sm:text-3xl">
            {content.title}
          </h2>

          <p className="mb-7 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
            {content.description}
          </p>

          {/* Dynamic Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {buttons.map((button, index) => (
              <button
                key={index}
                type="button"
                onClick={() =>
                  window.open(
                    button.appUrl,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
                className={`w-full cursor-pointer rounded-xl px-5 py-3 text-sm font-semibold transition sm:w-auto ${
                  button.variant === "secondary"
                    ? "border border-white bg-transparent text-white hover:bg-white/10"
                    : "bg-white text-[#E62E77] hover:bg-[#FFF1F6]"
                }`}
              >
                {button.text}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile App Image */}
        <div className="flex w-full justify-center sm:w-[35%]">
          <img
            src={mobile}
            alt={content.imageAlt}
            loading="lazy"
            className="h-[400px] w-auto object-contain sm:h-[380px]"
          />
        </div>
      </div>
    </div>
  );
};

export default MicrobusAppCTA;
