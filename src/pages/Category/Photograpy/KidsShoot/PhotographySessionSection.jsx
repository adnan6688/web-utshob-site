
import React from "react";

const defaultCards = [
  {
    title: "Child's Age",
    description:
      "Choose an approach suited to newborns, babies or older children.",
    bgColor: "bg-[#f0f7fc]",
    borderColor: "border-[#e1eff9]",
  },
  {
    title: "Session Setting",
    description: "Specify home, studio or outdoor preferences.",
    bgColor: "bg-[#fdf2f4]",
    borderColor: "border-[#f9e1e6]",
  },
  {
    title: "Desired Output",
    description:
      "Share the theme, family participation and final photo needs.",
    bgColor: "bg-[#f4f6f8]",
    borderColor: "border-[#e8ecef]",
  },
];

const colorPalette = [
  { bg: "bg-[#f0f7fc]", border: "border-[#e1eff9]" },
  { bg: "bg-[#fdf2f4]", border: "border-[#f9e1e6]" },
  { bg: "bg-[#f4f6f8]", border: "border-[#e8ecef]" },
];

const PhotographySessionSection = ({
  heading = "Photography Based on Age & Session",
  subheading = "Different ages can need different photography approaches. Choose the service that best matches the child and the session you want.",
  items = defaultCards,
}) => {
  return (
    <section>
      <div>
        {/* Heading & Subheading */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#142131] tracking-tight">
            {heading}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#5a6879] max-w-4xl leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* Responsive Flex Cards */}
        <div className="flex flex-wrap gap-5">
          {items.map((item, index) => {
            const fallbackColor = colorPalette[index % colorPalette.length];
            const cardBg = item.bgColor || fallbackColor.bg;
            const cardBorder = item.borderColor || fallbackColor.border;

            return (
              <div
                key={index}
                className={`w-full sm:flex-1 sm:min-w-[260px] ${cardBg} border ${cardBorder} rounded-xl p-6 transition-all duration-300 hover:shadow-sm`}
              >
                <h3 className="text-base sm:text-lg font-semibold text-[#142131] mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-[#5a6879] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PhotographySessionSection;
