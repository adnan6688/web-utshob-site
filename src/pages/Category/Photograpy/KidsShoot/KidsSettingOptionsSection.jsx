import React, { useState } from "react";

const defaultItems = [
  {
    id: "at-home",
    title: "At Home",
    description:
      "Specify your home location and any setup or space requirements.",
  },
  {
    id: "studio",
    title: "Studio",
    description:
      "Ask if the provider offers a studio, props or outfits.",
  },
  {
    id: "outdoor",
    title: "Outdoor",
    description:
      "Confirm your preferred outdoor location and session duration.",
  },
];

const columnClasses = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
};

const KidsSettingOptionsSection = ({
  title = "Home, Studio or Outdoor",
  subtitle = "The available setting depends on the provider. Tell providers your preference so quotations reflect the actual location and session.",
  items = defaultItems,
  columns = 3,
  selectable = false,
  multiple = false,
  value, // controlled selection (id or array of ids)
  defaultValue = multiple ? [] : null,
  onChange,
  accentColorClass = "text-[#e11d74]",
  activeBorderClass = "border-[#e11d74] ring-1 ring-[#e11d74]/30",
  cardClassName = "",
}) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = isControlled ? value : internalValue;

  const gridClass = columnClasses[columns] || columnClasses[3];

  const isItemSelected = (itemKey) => {
    if (multiple) {
      return Array.isArray(selected) && selected.includes(itemKey);
    }
    return selected === itemKey;
  };

  const handleSelect = (item, index) => {
    if (!selectable) return;

    const itemKey = item.id ?? index;
    let nextValue;

    if (multiple) {
      const current = Array.isArray(selected) ? selected : [];
      nextValue = current.includes(itemKey)
        ? current.filter((k) => k !== itemKey)
        : [...current, itemKey];
    } else {
      nextValue = selected === itemKey ? null : itemKey;
    }

    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onChange?.(nextValue, item);
  };

  return (
    <section
      className={``}
    >
      <div className="">
        {/* Header */}
        <div className="mb-5">
          {title && (
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142334] tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-1.5 text-sm sm:text-base text-[#5f7082]">
              {subtitle}
            </p>
          )}
        </div>

        {/* Cards Grid */}
        <div className={`grid ${gridClass} gap-4 sm:gap-5`}>
          {items.map((item, index) => {
            const itemKey = item.id ?? index;
            const active = isItemSelected(itemKey);
            const CardTag = selectable ? "button" : "div";

            return (
              <CardTag
                key={itemKey}
                type={selectable ? "button" : undefined}
                onClick={selectable ? () => handleSelect(item, index) : undefined}
                aria-pressed={selectable ? active : undefined}
                className={`text-left w-full bg-white rounded-xl border p-5 sm:p-6 transition-all duration-150 ${
                  selectable
                    ? "cursor-pointer hover:shadow-sm focus:outline-none"
                    : ""
                } ${
                  active
                    ? `${activeBorderClass} bg-[#fff9fc]`
                    : "border-[#e6ecf2]"
                } ${cardClassName}`}
              >
                <h3
                  className={`text-lg font-semibold leading-snug ${
                    item.titleColorClass || accentColorClass
                  }`}
                >
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-2 text-sm sm:text-[15px] text-[#64748b] leading-relaxed">
                    {item.description}
                  </p>
                )}
              </CardTag>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KidsSettingOptionsSection;