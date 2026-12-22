
import React from "react";

const defaultData = {
  heading: "Book Only the Stage or Add More Services",

  stageOnly: {
    number: "01",
    title: "Wedding Stage Only",
    description: "Book only Wedding Stage Decoration.",
  },

  addMore: {
    number: "02",
    title: "Add More Services",
    description:
      "Add services such as Wedding Gate Decoration, Walkway Decoration, Head Table Decoration, Wedding Car Decoration and Photography.",
    services: [
      "Wedding Gate Decoration",
      "Walkway Decoration",
      "Head Table Decoration",
      "Wedding Car Decoration",
      "Photography",
    ],
  },

  separatePrograms: {
    title: "Separate programs on different dates",
    description:
      "For separate Holud, Wedding and Reception dates, create requirements for each program.",
    programs: ["Holud", "Wedding", "Reception"],
  },
};

export default function WeddingStageAddMoreService({ data = {} }) {
  const content = {
    ...defaultData,
    ...data,
    stageOnly: {
      ...defaultData.stageOnly,
      ...data.stageOnly,
    },
    addMore: {
      ...defaultData.addMore,
      ...data.addMore,
    },
    separatePrograms: {
      ...defaultData.separatePrograms,
      ...data.separatePrograms,
    },
  };

  const { heading, stageOnly, addMore, separatePrograms } = content;

  return (
    <section>
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#111318] mb-8">
          {heading}
        </h2>

        {/* Top Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Card 1: Stage Only */}
          <div className="bg-[#FFF1F6] rounded-2xl p-6 border border-[#E1E5EA] flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E62E77] text-white text-sm font-bold mb-4">
                {stageOnly.number}
              </span>

              <h3 className="text-lg font-bold text-[#111318] mb-2">
                {stageOnly.title}
              </h3>

              <p className="text-sm text-[#59606C]">
                {stageOnly.description}
              </p>
            </div>
          </div>

          {/* Card 2: Add More Services */}
          <div className="bg-[#EDF8FF] rounded-2xl p-6 border border-[#E1E5EA] flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[#E62E77] border border-rose-200 text-sm font-bold mb-4">
                {addMore.number}
              </span>

              <h3 className="text-lg font-bold text-[#111318] mb-2">
                {addMore.title}
              </h3>

              <p className="text-sm text-[#59606C] mb-5 leading-[145%]">
                {addMore.description}
              </p>

              {/* Service Badges */}
              <div className="flex flex-wrap gap-2">
                {addMore.services.map((service, idx) => (
                  <span
                    key={idx}
                    className="bg-white text-[#111318] text-sm font-medium px-3.5 py-1.5 rounded-full border border-[#D7DEE7]"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner: Separate Programs */}
        <div className="bg-[#F4F6F8] rounded-2xl p-6 border border-gray-200/60">
          <h4 className="text-sm font-bold text-[#111318] mb-1">
            {separatePrograms.title}
          </h4>

          <p className="text-sm text-[#59606C] mb-4">
            {separatePrograms.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {separatePrograms.programs.map((program, idx) => (
              <div
                key={idx}
                className="bg-white rounded-full py-2 px-4 text-center text-sm font-medium text-[#111318] border border-[#D7DEE7]"
              >
                {program}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
