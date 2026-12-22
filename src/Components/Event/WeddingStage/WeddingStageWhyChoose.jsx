
import React from "react";

const defaultFeatureCards = [
  {
    number: "01",
    title: "Choose Your Design",
    description: "Choose a design or upload your own.",
  },
  {
    number: "02",
    title: "Requirement-Based Bids",
    description: "Receive bids based on the requirement.",
  },
  {
    number: "03",
    title: "Compare Before Deciding",
    description: "Compare providers before deciding.",
  },
  {
    number: "04",
    title: "More Choice",
    description:
      "You are not limited to one decorator or one fixed stage package.",
  },
];

const defaultData = {
  heading: "Why Choose Utshob for Wedding Stage Decoration?",
  subheading: "Bangladesh's Event App",
  featureCards: defaultFeatureCards,
  taglineTitle: "Event App মানে Utshob.xyz",
  taglineDescription: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",
};

export default function WeddingStageWhyChoose({ data = {} }) {
  const content = {
    ...defaultData,
    ...data,
  };

  const {
    heading,
    subheading,
    featureCards,
    taglineTitle,
    taglineDescription,
  } = content;

  return (
    <section>
      <div className="space-y-6">
        {/* Title */}
        <div className="flex flex-col gap-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111318] mb-1">
            {heading}
          </h2>

          <p className="text-[15px] font-semibold text-[#E62E77]">
            {subheading}
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featureCards.map((card, index) => (
            <div
              key={card.number || index}
              className="bg-white rounded-2xl p-5 border border-[#E1E5EA] flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-pink-50 text-[#E62E77] text-sm font-bold mb-3 border border-[#E1E5EA]">
                  {card.number}
                </span>

                <h3 className="text-sm font-bold text-[#111318] mb-1.5">
                  {card.title}
                </h3>

                <p className="text-sm text-[#59606C] leading-[145%]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Tagline Box */}
        <div className="bg-white rounded-2xl p-5 border border-[#F0C5D6]">
          <h4 className="text-sm font-bold text-[#111318] mb-1">
            {taglineTitle}
          </h4>

          <p className="text-sm text-[#E62E77] font-medium">
            {taglineDescription}
          </p>
        </div>
      </div>
    </section>
  );
}
