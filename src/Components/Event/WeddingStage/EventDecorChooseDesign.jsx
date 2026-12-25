
import React from "react";
import { Upload } from "lucide-react";

import tow_chairdecor from "../../../../public/images/wedding_stage/tow_chairdecor.webp";
import floral_weddding from "../../../../public/images/wedding_stage/floral_weddding.webp";
import premium from "../../../../public/images/wedding_stage/premium.webp";
import inddor from "../../../../public/images/wedding_stage/inddor.webp";

// Default Wedding Images
const defaultImages = [
  {
    image: tow_chairdecor,
    alt: "Utshob App Wedding Stage Design Template",
  },
  {
    image: floral_weddding,
    alt: "Floral Stage Setup Design Collection",
  },
  {
    image: premium,
    alt: "Traditional Bangladesh Wedding Decoration",
  },
  {
    image: inddor,
    alt: "Premium Customized Stage Setup",
  },
];

const EventDecorChooseDesign = ({ data = {} }) => {
  const {
    heading = "Choose a Design or Upload Your Own",

    badge = "IN THE UTSHOB APP",

    intro =
      "These are two ways to define the design before providers bid.",

    images = defaultImages,

    designCollectionLabel = "Design collection in app",

    existingDesignTitle = "Choose an Existing Design",

    existingDesignDescription =
      "Browse wedding stage designs available in the Utshob app and select one that matches your event.",

    referenceLabel = "Your reference image",

    uploadBadge = "UPLOAD IN UTSHOB APP",

    uploadTitle = "Upload Your Own Wedding Stage Design",

    uploadDescription =
      "Already have a stage idea from Pinterest, Facebook, another event or your own reference?",

    uploadSubDescription =
      "Upload the image and add the specifications you need.",

    footer =
      "Relevant providers can review the same design and requirement before submitting their bids.",

    appUrl =
      "https://play.google.com/store/apps/details?id=xyz.Utshob",
  } = data;

  const displayImages = images?.length ? images : defaultImages;

  return (
    <section className="w-full">

      {/* Header Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold leading-[38px] tracking-normal text-[#111318] sm:text-3xl">
          {heading}
        </h2>

        <div className="mt-2 flex flex-col items-center sm:flex-row sm:items-start sm:gap-2">
          <span className="rounded-full bg-[#FFF1F6] px-2.5 py-1 text-[14px] font-semibold uppercase tracking-normal text-[#E91E63] sm:text-sm">
            {badge}
          </span>

          <span className="text-center text-[14px] leading-[19px] text-[#667085] sm:text-left sm:text-[13px]">
            {intro}
          </span>
        </div>
      </div>

      {/* Two Column Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">

        {/* Card 1: Existing Design */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E1E5EA] bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out hover:border-gray-200">

          <div>

            {/* Visual Design Grid */}
            <div className="relative mb-6 rounded-xl border border-[#F7B7CF] bg-pink-50/100 p-4">

              <div className="grid grid-cols-2 gap-3">

                {displayImages.slice(0, 4).map((item, index) => (
                  <div
                    key={index}
                    className="h-28 sm:h-34 overflow-hidden rounded-lg bg-pink-100/70"
                  >
                    <img
                      src={item.image}
                      alt={item.alt || "Event stage design"}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}

              </div>

              {/* Design Collection Link */}
              <div className="mt-3">
                <a
                  href={appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border border-pink-200 bg-white px-3 py-1 text-sm font-semibold text-[#E91E63] shadow-sm transition-all duration-200 hover:bg-pink-50 hover:shadow-md active:scale-95"
                >
                  {designCollectionLabel}
                </a>
              </div>

            </div>

            {/* Card Content */}
            <h3 className="mb-2 text-lg font-bold text-[#111318]">
              {existingDesignTitle}
            </h3>

            <p className="text-sm leading-[145%] text-[#59606C]">
              {existingDesignDescription}
            </p>

          </div>
        </div>

        {/* Card 2: Upload Your Own Design */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E1E5EA] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">

          <div>

            {/* Visual Upload Area */}
            <div className="mb-6 flex h-60 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#EDF8FF] p-6 text-center">

              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-pink-100 bg-white shadow-sm">
                <Upload className="h-5 w-5 text-[#E91E63]" />
              </div>

              <p className="mb-2 text-sm font-semibold text-[#111318]">
                {referenceLabel}
              </p>

              <span className="inline-block rounded-full border border-pink-200 bg-white px-3 py-1 text-sm uppercase tracking-normal text-[#E91E63]">
                {uploadBadge}
              </span>

            </div>

            {/* Card Content */}
            <h3 className="mb-2 text-lg font-bold text-[#111318]">
              {uploadTitle}
            </h3>

            <p className="mb-2 text-sm leading-[145%] text-[#59606C]">
              {uploadDescription}
            </p>

            <p className="text-sm leading-[145%] text-[#59606C]">
              {uploadSubDescription}
            </p>

          </div>
        </div>

      </div>

      {/* Bottom Footer Note */}
      <div className="mt-6 rounded-xl bg-slate-100/70 p-4 text-center">
        <p className="text-sm leading-[21px] text-[#111318]">
          {footer}
        </p>
      </div>

    </section>
  );
};

export default EventDecorChooseDesign;
