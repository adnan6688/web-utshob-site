
import React from "react";

import {
  FaCarSide,
  FaBusSimple,
  FaPeopleGroup,
  FaMapLocationDot,
  FaBriefcase,
  FaTree,
  FaCalendarDays,
  FaRoute,
} from "react-icons/fa6";

const defaultVehicleCards = [
  {
    id: 1,
    title: "Weddings",
    description:
      "Arrange a groom's car, decorated wedding car, family vehicles and guest transportation according to each wedding program.",
    bgCard: "bg-[#FFF1F6] border-[#D9DEE5]",
    icon: FaCarSide,
  },
  {
    id: 2,
    title: "Wedding Guest Transportation",
    description:
      "Use Noah, HiAce, Minibus, Bus or a combination of vehicle types based on guest count and the transport plan.",
    bgCard: "bg-[#EDF8FF] border-[#D9DEE5]",
    icon: FaBusSimple,
  },
  {
    id: 3,
    title: "Family Trips",
    description:
      "Choose based on passenger count, luggage, route, stops and return plan. A Sedan or Noah may fit smaller requirements; a larger group may need HiAce or another group vehicle.",
    bgCard: "bg-[#FFF1F6] border-[#D9DEE5]",
    icon: FaPeopleGroup,
  },
  {
    id: 4,
    title: "Tours",
    description:
      "Define the destination, trip timing, stops and return requirement.",
    bgCard: "bg-[#EDF8FF] border-[#D9DEE5]",
    icon: FaMapLocationDot,
  },
  {
    id: 5,
    title: "Corporate Transportation",
    description:
      "Request transport for employees, teams, clients, guests, corporate programs or VIP requirements.",
    bgCard: "bg-[#FFF1F6] border-[#D9DEE5]",
    icon: FaBriefcase,
  },
  {
    id: 6,
    title: "Picnics & Group Outings",
    description:
      "Consider HiAce, Minibus, Coaster-type vehicles or Buses according to group size and required seating capacity.",
    bgCard: "bg-[#EDF8FF] border-[#D9DEE5]",
    icon: FaTree,
  },
  {
    id: 7,
    title: "Events",
    description:
      "Plan different vehicles for different passenger groups, dates or event programs.",
    bgCard: "bg-[#FFF1F6] border-[#D9DEE5]",
    icon: FaCalendarDays,
  },
  {
    id: 8,
    title: "One Way & Round Trip",
    description:
      "Both One Way and Round Trip journeys can be submitted with the required route, timing, stops and return details.",
    bgCard: "bg-[#EDF8FF] border-[#D9DEE5]",
    icon: FaRoute,
  },
];

export default function CarRentalVehicleTrip({
  title = "Find the Right Vehicle for Your Trip",
  cards = defaultVehicleCards,
  defaultIcon: DefaultIcon = FaCarSide,
}) {
  const vehicleCards = Array.isArray(cards) ? cards : defaultVehicleCards;

  return (
    <section className="w-full">
      <div className="space-y-3">

        {/* Section Heading */}
        <div>
          <h2 className="text-xl font-bold text-[#111318] sm:text-3xl">
            {title}
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 lg:gap-6">
          {vehicleCards.map((item, index) => {
            const Icon = item.icon || DefaultIcon;

            return (
              <div
                key={item.id || index}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6 ${
                  item.bgCard || "bg-white border-[#D9DEE5]"
                }`}
              >
                <div className="flex flex-col gap-y-3">

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white sm:h-12 sm:w-12 ${
                        item.iconBg || "bg-[#D61F68]"
                      }`}
                    >
                      <Icon className="text-xl" />
                    </div>

                    <h3 className="min-w-0 text-base font-bold leading-6 text-[#111318] sm:text-lg">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs leading-[1.6] text-[#5E6878] sm:text-sm">
                    {item.description}
                  </p>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
