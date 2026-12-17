
import React from "react";
import { FaArrowRight } from "react-icons/fa6";

const defaultSteps = [
  {
    id: 1,
    number: "01",
    title: "Choose a Design or Upload Your Own",
    description:
      "Select a design available in the Utshob app or upload your own reference image. Add the specifications providers need to understand your requirement.",
  },
  {
    id: 2,
    number: "02",
    title: "Submit Your Requirement",
    description:
      "Add your event date, location, preferred style, reference images and other important details.",
  },
  {
    id: 3,
    number: "03",
    title: "Receive Quotations",
    description:
      "Relevant service providers can review your request and submit quotations.",
  },
  {
    id: 4,
    number: "04",
    title: "Compare Your Options",
    description: "Compare available providers based on:",
    tags: [
      "Price",
      "Included & Excluded items",
      "Rating",
      "Reviews",
      "Portfolio",
    ],
  },
  {
    id: 5,
    number: "05",
    title: "Choose Your Provider",
    description:
      "Select the provider and quotation that best fit your requirement.",
  },
  {
    id: 6,
    number: "06",
    title: "Confirm Your Order",
    description:
      "Confirm the selected service by paying the required token money.",
  },
  {
    id: 7,
    number: "07",
    title: "Coordinate with Your Provider",
    description:
      "After the order is confirmed, you and the selected service provider can communicate directly about the event location, timing, design and setup requirements.",
  },
  {
    id: 8,
    number: "08",
    title: "Complete the Service",
    description:
      "The provider completes the agreed service based on your confirmed requirement.",
  },
  {
    id: 9,
    number: "09",
    title: "Rate & Review",
    description:
      "After the service is completed, you can rate and review the provider based on your experience.",
  },
];

const defaultFlowItems = [
  "One Request",
  "Multiple Quotations",
  "Compare",
  "Book",
];

export default function EventDecorationHowWork({
  title = "How Event Decoration Works on Utshob",
  steps = defaultSteps,
  flowItems = defaultFlowItems,
  buttonText = "Start Your Decoration Request",
  onButtonClick,
  columns = 3,
  showFlow = true,
  showButton = true,
  buttonClassName = "",
  className = "",
  cardClassName = "",
  badgeClassName = "",
}) {
  const workSteps = Array.isArray(steps) ? steps : defaultSteps;

  const workFlow = Array.isArray(flowItems)
    ? flowItems
    : defaultFlowItems;

  const gridColumns = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      console.log("Start request clicked");
    }
  };

  return (
    <section className={`w-full ${className}`}>
      <div className="w-full">

        {/* Header */}
        <div className="mb-6 sm:mb-10">
          {title && (
            <h2 className="mb-2 text-2xl font-bold text-[#111318] sm:text-3xl md:text-4xl">
              {title}
            </h2>
          )}

          {/* Flow Items */}
          {showFlow && workFlow.length > 0 && (
            <p className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-medium text-[#E62E77] sm:text-base">
              {workFlow.map((item, index) => (
                <React.Fragment key={index}>
                  <span>{item}</span>

                  {index < workFlow.length - 1 && (
                    <FaArrowRight className="shrink-0 text-xs" />
                  )}
                </React.Fragment>
              ))}
            </p>
          )}
        </div>

        {/* Steps Grid */}
        <div
          className={`mb-8 grid gap-4 sm:gap-5 lg:mb-12 lg:gap-6 ${
            gridColumns[columns] || gridColumns[3]
          }`}
        >
          {workSteps.map((step, index) => (
            <div
              key={step.id || index}
              className={`flex flex-col justify-between rounded-2xl border border-[#E2E6EB] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6 lg:p-8 ${cardClassName}`}
            >
              <div>

                {/* Badge & Title */}
                <div className="mb-4 flex items-start gap-3 sm:gap-4">
                  {step.number && (
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E62E77] text-sm font-bold text-white ${badgeClassName}`}
                    >
                      {step.number}
                    </span>
                  )}

                  <h3 className="pt-1 text-base font-bold leading-snug text-[#111318] sm:text-lg">
                    {step.title}
                  </h3>
                </div>

                {/* Description */}
                {step.description && (
                  <p className="text-sm leading-relaxed text-[#5E6878]">
                    {step.description}
                  </p>
                )}

                {/* Optional Tags */}
                {Array.isArray(step.tags) && step.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-2 text-xs font-medium text-[#5E6878]">
                    {step.tags.map((tag, tagIndex) => (
                      <React.Fragment key={tagIndex}>
                        <span>{tag}</span>

                        {tagIndex < step.tags.length - 1 && (
                          <FaArrowRight className="shrink-0 text-[9px] text-[#E62E77]" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        {showButton && buttonText && (
          <div>
            <button
              type="button"
              onClick={handleButtonClick}
              className={`w-full rounded-lg bg-[#E62E77] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors duration-300 hover:bg-[#d02b5e] sm:w-fit ${buttonClassName}`}
            >
              {buttonText}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
