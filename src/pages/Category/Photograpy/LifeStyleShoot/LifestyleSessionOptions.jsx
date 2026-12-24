import React from "react";

const defaultSessionOptions = [
  {
    id: "natural-portraits",
    title: "Natural portraits",
    description: "Relaxed, natural-looking portraits.",
    bgColor: "#ffffff",
    borderColor: "#e6ebf0",
  },
  {
    id: "indoor-lifestyle-photography",
    title: "Indoor lifestyle photography",
    description: "Lifestyle images in an agreed indoor setting.",
    bgColor: "#ffffff",
    borderColor: "#e6ebf0",
  },
  {
    id: "outdoor-lifestyle-photography",
    title: "Outdoor lifestyle photography",
    description: "Lifestyle portraits in an outdoor setting.",
    bgColor: "#ffffff",
    borderColor: "#e6ebf0",
  },
  {
    id: "story-focused-images",
    title: "Story-focused images",
    description: "People, activities and surroundings in a story-driven style.",
    bgColor: "#ffffff",
    borderColor: "#e6ebf0",
  },
  {
    id: "personal-lifestyle-portraits",
    title: "Personal lifestyle portraits",
    description: "Individual portraits that reflect your personality.",
    bgColor: "#ffffff",
    borderColor: "#e6ebf0",
  },
  {
    id: "other-supported-lifestyle-requirements",
    title: "Other supported lifestyle requirements",
    description: "Specify any other supported lifestyle concept in your brief.",
    bgColor: "#ffffff",
    borderColor: "#e6ebf0",
  },
];

const LifestyleSessionOptions = ({
  heading = "Lifestyle Session Options",
  subheading = "Choose the lifestyle photography style that fits your shoot.",
  options = defaultSessionOptions,
  sectionBgColor = "#f5f8fa",
}) => {
  return (
    <section
      aria-labelledby="lifestyle-session-options-heading"
      style={{ backgroundColor: sectionBgColor }}
      className="w-full py-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h2
            id="lifestyle-session-options-heading"
            className="text-xl sm:text-3xl font-bold text-[#142131] tracking-normal"
          >
            {heading}
          </h2>
          <p className="mt-1.5 text-sm sm:text-[17px] text-[#64748b]">{subheading}</p>
        </header>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 list-none p-0 m-0">
          {options.map((option, index) => {
            const bgColor = option.bgColor || "#ffffff";
            const borderColor = option.borderColor || "#e6ebf0";

            return (
              <li
                key={option.id || index}
                style={{
                  backgroundColor: bgColor,
                  borderColor: borderColor,
                }}
                className="rounded-xl border px-4 py-4 sm:py-5 transition-colors duration-200"
              >
                <h3 className="text-[15px] sm:text-[18px] font-semibold text-[#142131] leading-snug">
                  {option.title}
                </h3>
                <p className="mt-1.5 text-[13px] sm:text-base text-[#64748b] leading-relaxed">
                  {option.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default LifestyleSessionOptions;