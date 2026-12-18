
"use client";

import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";

const defaultOptions = [
  {
    id: 1,
    number: "01",
    title: "Book a Single Shoot Service",
    description:
      "Need only photography? Request photography. Need only videography? Request videography.",
    highlight: "Photography only · Videography only",
    active: false,
  },
  {
    id: 2,
    number: "02",
    title: "Combine Photo + Video",
    description:
      "Need both? Define one complete photography and videography requirement.",
    highlight: "Photography + Videography",
    active: true,
  },
  {
    id: 3,
    number: "03",
    title: "Plan Multiple Programs Separately",
    description:
      "For weddings with several programs, requirements may also be different for each program.",
    highlight:
      "Holud · Wedding · Reception · Engagement · Other programs",
    footer:
      "Different dates, venues, coverage hours and deliverables can be submitted as separate requirements instead of forcing everything into one generic package. You can also book other event services through Utshob when your event needs them.",
    active: false,
  },
];

export default function EventCoverageOptions({
  title = "Build the Coverage Your Event Actually Needs",
  subtitle = "Plan the Way You Want",
  description = "Choose one shoot service, combine photography and videography, or create separate requirements for different programs.",
  options = defaultOptions,
  buttonText = "Build Your Event Request",
  onButtonClick,
  onOptionChange,
}) {
  const [selectedOption, setSelectedOption] = useState(2);

  const cards = Array.isArray(options) ? options : defaultOptions;

  const handleOptionClick = (option) => {
    setSelectedOption(option.id);

    if (onOptionChange) {
      onOptionChange(option);
    }
  };

  return (
    <section className="">
      <div className="">

        {/* Section Header */}
        <div className="mb-7 sm:mb-9">
          <h2 className="text-xl font-bold leading-normal text-[#17191D] sm:text-2xl lg:text-[28px]">
            {title}
          </h2>

          <p className="mt-2 text-sm font-bold text-[#D62B75] sm:text-base">
            {subtitle}
          </p>

          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#68717E] sm:text-sm">
            {description}
          </p>
        </div>

        {/* Options Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {cards.map((item, index) => {
            const isActive = selectedOption === item.id;

            return (
              <button
                key={item.id || index}
                type="button"
                onClick={() => handleOptionClick(item)}
                className={`group flex min-h-[245px] w-full flex-col rounded-xl border p-4 text-left transition-all duration-300 sm:p-5 lg:min-h-[270px] ${
                  isActive
                    ? "border-[#F2C9D9] bg-[#FFF1F6] shadow-sm"
                    : "border-[#E2E5E9] bg-white hover:-translate-y-1 hover:border-[#E9A9C3] hover:shadow-md"
                }`}
              >
                {/* Card Heading */}
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold transition-colors ${
                      isActive
                        ? "bg-[#E62E77] text-white"
                        : "bg-[#FFF1F6] text-[#D62B75]"
                    }`}
                  >
                    {item.number}
                  </span>

                  <h3 className="pt-1 text-sm font-bold leading-5 text-[#22252A] sm:text-base">
                    {item.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="mt-6 text-sm leading-[1.7] text-[#69717C] sm:text-[13px]">
                  {item.description}
                </p>

                {/* Highlight */}
                {item.highlight && (
                  <div
                    className={`mt-auto rounded-lg px-3 py-3  text-[13px] leading-relaxed sm:text-[12px] ${
                      isActive
                        ? "bg-white/80 text-[#D62B75]"
                        : "bg-[#F4F5F6] text-[#505966]"
                    }`}
                  >
                    {item.highlight}
                  </div>
                )}

                {/* Footer */}
                {item.footer && (
                  <p className="mt-3  text-[13px] leading-[1.7] text-[#69717C] sm:text-[12px]">
                    {item.footer}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              if (onButtonClick) {
                onButtonClick(selectedOption);
              } else {
                console.log("Selected option:", selectedOption);
              }
            }}
            className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#E62E77] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#CC1766] hover:shadow-md active:scale-[0.98] sm:w-auto sm:min-w-[185px]"
          >
            {buttonText}
            <FaArrowRight className="text-[12px]" />
          </button>
        </div>

      </div>
    </section>
  );
}
