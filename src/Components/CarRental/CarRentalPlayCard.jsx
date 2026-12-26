import React from 'react';
import { Car, Truck, Bus, ArrowRight } from 'lucide-react';
import { FaPlus } from "react-icons/fa6";
import Button from '../Shared/Button';

export default function CarRentalPlayCard() {
  const options = [
    {
      badge: 'SINGLE REQUIREMENT',
      title: 'Request One Vehicle',
      description: 'Request one Sedan, Noah or another suitable vehicle for one trip, family requirement or corporate movement.',
      icon: Car,
      bgColor: 'bg-pink-50',
      iconBg: 'bg-[#D61F68]',
    },
    {
      badge: 'MULTI-VEHICLE REQUIREMENT',
      title: 'Request Several Vehicles',
      description: 'Define the complete number and type of vehicles needed for a wedding, event or group transport plan.',
      icon: Truck,
      bgColor: 'bg-sky-50',
      iconBg: 'bg-[#D61F68]',
    },
    {
      badge: 'MIXED REQUIREMENT',
      title: 'Build a Mixed Transport Plan',
      description: 'Combine different vehicle types for the groom, family, guests or separate event programs.',
      icon: Bus,
      bgColor: 'bg-pink-50',
      iconBg: 'bg-[#D61F68]',
    },
  ];

  const exampleSteps = [
    {
      title: "Groom's Car",
      image: "/images/car/decorated-sedan-car.webp",
      alt: "Decorated groom's car",
    },
    {
      title: "Noah / HiAce for family",
      image: "/images/car/mircobus.webp",
      alt: "Noah and HiAce for family transportation",
    },
    {
      title: "Bus / Minibus for guests",
      image: "/images/minibus/minibus.webp",
      alt: "Bus and minibus for wedding guests",
    },
  ];

  return (
    <section className=" bg-white text-[#111318]">
      {/* Header Section */}
      <div className="mb-10 text-left">
        <span className="text-sm tracking-normalr uppercase font-semibold text-pink-600 block mb-2">
          BOOK ONE VEHICLE OR MULTIPLE VEHICLES
        </span>
        <h2 className="text-xl sm:text-3xl font-bold text-[#111318] mb-4 tracking-normal">
          Build the Transport Plan Your Event Actually Needs
        </h2>
        <p className="text-[#59606C] max-w-4xl text-sm sm:text-[15px] leading-[145%] tracking-normal">
          Need only one Sedan? Request one Sedan. Need one Noah for a family trip? Request one Noah. Need several vehicles for a wedding? Define the complete requirement.
        </p>
      </div>

      {/* Option Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {options.map((option, index) => {
          const Icon = option.icon;
          return (
            <div
              key={index}
              className={`${option.bgColor} rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-md`}
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`${option.iconBg} p-2.5 rounded-full text-white flex items-center justify-center shadow-sm`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[14px] font-bold tracking-normalr text-pink-600 uppercase block">
                      {option.badge}
                    </span>
                    <h3 className="text-lg font-bold text-[#111318] leading-snug">
                      {option.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm sm:text-sm text-[#5E6878] leading[145%] mt-4">
                  {option.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Example Box */}
      {/* Example Box */}
      <div className="mb-10 rounded-2xl border border-[#D61F68] bg-[#EDF8FF] p-3 sm:p-5">

        <span className="mb-1 block text-[12px] font-bold uppercase tracking-normal text-[#D61F68]">
          MIXED TRANSPORT PLAN EXAMPLE
        </span>

        <p className="mb-4 text-xs leading-relaxed text-[#59606C] sm:text-sm">
          One event requirement can combine the transport needed for each passenger group.
        </p>

        {/* Example Steps */}
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-2">

          {exampleSteps.map((step, idx) => (
            <React.Fragment key={idx}>

              {/* Step Item */}
              <div className="flex w-full flex-1 items-center gap-2 rounded-xl bg-[#FFF1F6] p-2.5 sm:min-w-0">

                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-white">
                  <img
                    src={step.image}
                    alt={step.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <span className="text-xs font-bold leading-snug text-[#111318] sm:text-[13px]">
                  {step.title}
                </span>

              </div>

              {/* Plus Icon */}
              {idx < exampleSteps.length - 1 && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D61F68] text-white">
                  <FaPlus className="h-3.5 w-3.5 rotate-90 sm:rotate-0" />
                </div>
              )}

            </React.Fragment>
          ))}

        </div>
      </div>

      {/* Footer Details */}
      <div className="mb-8">
        <p className="text-sm sm:text-sm text-[#111318] font-bold mb-2">
          Different programs can have separate:{' '}
          <span className="font-semibold text-[#5E6878]">
            Dates • Vehicle types • Vehicle quantities • Routes • Pickup points • Timings
          </span>
        </p>
        <p className="text-sm sm:text-sm text-[#59606C] leading[145%]">
          You do not have to force the whole event into one generic transport package. You can also arrange other event services through Utshob when your event requires them.
        </p>
      </div>

      {/* CTA Button */}
      <div>
        <Button
          href="https://play.google.com/store/apps/details?id=xyz.Utshob"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#D61F68] w-full sm:w-fit hover:bg-pink-700 text-white font-medium text-sm sm:text-sm px-6 py-3 rounded-xl shadow-md transition-colors duration-200"
        >
          Build Your Car Rental Requirement
        </Button>
      </div>
    </section>
  );
}