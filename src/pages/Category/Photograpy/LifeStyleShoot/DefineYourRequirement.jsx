import React from "react";
import { Check } from "lucide-react";

const defaultRequirements = [
  { id: "shoot-purpose", label: "Shoot purpose" },
  { id: "date", label: "Date" },
  { id: "location", label: "Location" },
  { id: "indoor-outdoor", label: "Indoor/outdoor" },
  { id: "duration", label: "Duration" },
  { id: "concept", label: "Concept" },
  { id: "mood", label: "Mood" },
  { id: "reference", label: "Reference" },
  { id: "photo-quantity", label: "Photo quantity" },
  { id: "edited-photos", label: "Edited photos" },
  { id: "delivery", label: "Delivery" },
];

const DefineYourRequirement = ({
  heading = "Define Your Requirement",
  subheading =
    "Tell photographers what you need so they can quote on the same lifestyle shoot requirement.",
  label = "Specify your exact requirement",
  items = defaultRequirements,
  sectionBgColor = "#FFF1F6",
  panelBgColor = "#ffffff",
  panelBorderColor = "#f7e6ec",
  accentColor = "#df266f",
  badgeBgColor = "#fcebf2",
  chipBgColor = "#ffffff",
  chipBorderColor = "#e6ebf0",
  selectedIds = [],
  onToggleItem,
}) => {
  return (
    <section
      aria-labelledby="define-your-requirement-heading"
      style={{ backgroundColor: sectionBgColor }}
      className="w-full py-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h2
            id="define-your-requirement-heading"
            className="text-xl sm:text-3xl font-bold text-[#142131] tracking-normal"
          >
            {heading}
          </h2>
          <p className="mt-1.5 text-sm sm:text-[17px] text-[#64748b]">{subheading}</p>
        </header>

        <div
          style={{
            backgroundColor: panelBgColor,
            borderColor: panelBorderColor,
          }}
          className="rounded-2xl border p-5 sm:p-7"
        >
          <p
            style={{ color: accentColor }}
            className="text-sm font-semibold mb-4"
          >
            {label}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 list-none p-0 m-0">
            {items.map((item, index) => {
              const req = typeof item === "string" ? { label: item } : item;
              const id = req.id || `req-${index}`;
              const isSelected = selectedIds.includes(id);

              const chipBg =
                req.bgColor || (isSelected ? badgeBgColor : chipBgColor);
              const chipBorder =
                req.borderColor || (isSelected ? accentColor : chipBorderColor);
              const iconBg = req.iconBgColor || badgeBgColor;
              const iconColor = req.iconColor || accentColor;

              const content = (
                <>
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: iconBg,
                      color: iconColor,
                    }}
                    className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm font-semibold text-[#142131] leading-snug">
                    {req.label}
                  </span>
                </>
              );

              return (
                <li key={id}>
                  {onToggleItem ? (
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onToggleItem(id, req)}
                      style={{
                        backgroundColor: chipBg,
                        borderColor: chipBorder,
                      }}
                      className="w-full flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors duration-200 cursor-pointer"
                    >
                      {content}
                    </button>
                  ) : (
                    <div
                      style={{
                        backgroundColor: chipBg,
                        borderColor: chipBorder,
                      }}
                      className="w-full flex items-center gap-3 rounded-xl border px-4 py-3.5"
                    >
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DefineYourRequirement;