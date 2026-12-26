
import React from "react";
import { Check } from "lucide-react";

const defaultComparisonItems = [
    {
        id: 1,
        title: "Actual Vehicle",
        description:
            "Check the actual vehicle offered, not just a representative website image. Confirm it matches your travel requirement.",
    },
    {
        id: 2,
        title: "Vehicle Model",
        description:
            "Confirm the proposed model if the preference matters. If you are flexible, compare suitable alternatives from partners.",
    },
    {
        id: 3,
        title: "Passenger Capacity",
        description:
            "Compare actual passenger capacity and luggage needs. Do not assume a fixed capacity from the vehicle type alone.",
    },
    {
        id: 4,
        title: "Exterior & Interior Photos",
        description:
            "Review exterior and interior photos of the actual proposed vehicle to understand its condition and suitability.",
    },
    {
        id: 5,
        title: "Route & Timing Match",
        description:
            "Confirm pickup, destination, start and end time, and return details against the trip you requested.",
    },
    {
        id: 6,
        title: "Stops, Extra Trips & Decoration",
        description:
            "Check the scope for planned stops, additional trips and wedding decoration. State these in the request before partners quote.",
    },
    {
        id: 7,
        title: "Partner Rating & Reviews",
        description:
            "Use previous customer feedback alongside the vehicle, route, scope and price to compare partner proposals.",
    },
    {
        id: 8,
        title: "Price",
        description:
            "Compare the total quotation against the same requirement. A lower rate alone does not establish a better transport offer.",
    },
    {
        id: 9,
        title: "Included & Excluded Items",
        description:
            "For the stated trip, driver, fuel and toll are included. Confirm any extra trips, waiting or decoration scope before booking.",
    },
];

export default function CarRentalCompare({
  title = "Compare More Than Car Rental Prices",
  subtitle = "Compare the Complete Transport Offer",
  description = "The lowest quotation is not automatically the right quotation. Partners may propose different vehicles or fulfil the requirement differently.",
  items = defaultComparisonItems,
  footerText = "Compare the actual transport offer—not only the quotation price.",
  columns = 3,
  showIcon = true,
  icon: CustomIcon,
  iconBg = "bg-[#E62E77]",
  cardBg = "bg-[#F5F6F8]",
  className = "",
}) {
  const comparisonItems = Array.isArray(items)
    ? items
    : defaultComparisonItems;

  const Icon = CustomIcon || Check;

  const gridColumns = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className={`w-full bg-white text-[#111318] ${className}`}>
      {/* Header Section */}
      <div className="mb-7 sm:mb-10 text-left">
        <h2 className="mb-2 text-xl font-bold tracking-normal text-[#111318] sm:text-2xl lg:text-3xl">
          {title}
        </h2>

        {subtitle && (
          <h3 className="mb-3 text-sm font-semibold text-[#E62E77] sm:text-base">
            {subtitle}
          </h3>
        )}

        {description && (
          <p className="max-w-3xl text-sm leading-relaxed text-[#5E6878] sm:text-sm">
            {description}
          </p>
        )}
      </div>

      {/* Comparison Cards */}
      <div
        className={`mb-8 grid gap-4 sm:gap-5 lg:gap-6 ${
          gridColumns[columns] || gridColumns[3]
        }`}
      >
        {comparisonItems.map((item, index) => {
          const ItemIcon = item.icon || Icon;

          return (
            <div
              key={item.id || index}
              className={`flex items-start gap-3 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:gap-4 sm:p-6 ${
                item.cardBg || cardBg
              }`}
            >
              {/* Icon */}
              {showIcon && (
                <div
                  className={`mt-0.5 flex shrink-0 items-center justify-center rounded-full p-1.5 text-white shadow-sm ${
                    item.iconBg || iconBg
                  }`}
                >
                  <ItemIcon className="h-4 w-4 stroke-[3]" />
                </div>
              )}

              {/* Card Content */}
              <div className="min-w-0">
                <h3 className="mb-1 text-sm font-bold text-[#111318] sm:text-base">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#5E6878] sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      {footerText && (
        <div>
          <p className="text-sm font-semibold text-[#E62E77] sm:text-base">
            {footerText}
          </p>
        </div>
      )}
    </section>
  );
}
