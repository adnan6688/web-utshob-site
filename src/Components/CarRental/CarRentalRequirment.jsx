import React from "react";
import Button from "../Shared/Button";

const requirementsData = [
    {
        number: "01",
        title: "Vehicle Type & Quantity",
        description:
            "Choose the type and number of vehicles needed. For example, request one Sedan for the couple and two HiAce vehicles for guests in the same transport requirement.",
        bgCard: "bg-[#FFF1F6] border-pink-100",
    },
    {
        number: "02",
        title: "Preferred Model or Flexible Vehicle Choice",
        description:
            "Specify Axio, Premio, Noah, HiAce, Prado, Mercedes-Benz or BMW if the model matters. If flexible, let partners propose a suitable vehicle and compare the actual model.",
        bgCard: "bg-[#EDF8FF] border-sky-100",
    },
    {
        number: "03",
        title: "Passenger Requirement",
        description:
            "Share total passenger count and luggage needs. Confirm the actual passenger capacity of each proposed vehicle before selecting it.",
        bgCard: "bg-[#FFF1F6] border-pink-100",
    },
    {
        number: "04",
        title: "Pickup & Destination",
        description:
            "Give the exact pickup and destination. For a round trip, include return location and route; list venue or hotel pickup points if relevant.",
        bgCard: "bg-[#EDF8FF] border-sky-100",
    },
    {
        number: "05",
        title: "One Way or Round Trip",
        description:
            "One way: pickup to destination only. Round trip: include the return requirement. Choose the journey type before partners quote.",
        bgCard: "bg-[#FFF1F6] border-pink-100",
    },
    {
        number: "06",
        title: "Start, End & Return Time",
        description:
            "Provide start, end and return times, including waiting or preparation needs. Partners quote the complete vehicle, route and timing—not one universal hourly rate.",
        bgCard: "bg-[#EDF8FF] border-sky-100",
    },
    {
        number: "07",
        title: "Multiple Stops",
        description:
            "List each planned stop in order, such as a home pickup, venue and hotel. Include any waiting needs in your request before partners quote.",
        bgCard: "bg-[#FFF1F6] border-pink-100",
    },
    {
        number: "08",
        title: "Extra Trip",
        description:
            "Need a second run to collect guests? Include that extra trip, pickup and timing in the same requirement instead of assuming it is covered.",
        bgCard: "bg-[#EDF8FF] border-sky-100",
    },
    {
        number: "09",
        title: "Multiple Programs",
        description:
            "Holud, Wedding and Reception can have separate vehicle types, quantities, dates, routes and timings. Define each program's transport needs.",
        bgCard: "bg-[#FFF1F6] border-pink-100",
    },
    {
        number: "10",
        title: "Car Decoration",
        description:
            "For a groom's car, specify whether decoration is needed, the preferred style and extra preparation time. Confirm the decoration scope in the quotation.",
        bgCard: "bg-[#EDF8FF] border-sky-100",
    },
    {
        number: "11",
        title: "What Is Included in the Quotation?",
        description:
            "For the stated trip, the partner quotation includes driver, fuel and toll. Self-drive is not currently offered. Check the quoted scope for extra stops or trips.",
        bgCard: "bg-[#FFF1F6] border-pink-100",
    },
    {
        number: "12",
        title: "How Is the Rental Price Calculated?",
        description:
            "Quotes vary by vehicle, route, timing, journey type, quantity and extra requirements. Compare the actual proposed vehicle and full quote; there is no single fixed rental price.",
        bgCard: "bg-[#EDF8FF] border-sky-100",
    },
];

export default function CarRentalRequirment() {
    return (
        <section className="w-full">
            <div className="space-y-8 rounded-2xl border border-[#DDE1E7] bg-white p-3 sm:p-5 sm:pb-10">

                {/* Header Section */}
                <div className="space-y-2">
                    <span className="text-[13px] font-bold uppercase tracking-normal text-[#D61F68] sm:text-sm">
                        TELL PARTNERS EXACTLY WHAT YOU NEED
                    </span>

                    <h2 className="text-xl font-bold text-[#111318] sm:text-3xl">
                        Define Your Car Rental Requirement
                    </h2>

                    <p className="max-w-4xl text-sm leading-[145%] text-[#5E6878]">
                        A Sedan for a corporate meeting, a Noah for a family
                        trip, several HiAce vehicles for wedding guests and a
                        Bus for a picnic should not fit the same generic rental
                        package. Define your actual transportation requirement
                        so relevant partners can quote against a clearer and
                        more comparable scope.
                    </p>
                </div>

                {/* Requirement Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
                    {requirementsData.map((item) => (
                        <article
                            key={item.number}
                            className={`flex flex-col justify-between rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-5 ${item.bgCard}`}
                        >
                            <div className="flex flex-col gap-y-3">
                                {/* Number and Title */}
                                <div className="flex items-center gap-x-2.5">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D61F68] text-sm font-bold text-white">
                                        {item.number}
                                    </div>

                                    <h3 className="text-sm font-bold leading-snug text-[#111318] sm:text-base">
                                        {item.title}
                                    </h3>
                                </div>

                                {/* Description */}
                                <p className="text-sm leading-[145%] text-[#5E6878]">
                                    {item.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Bottom Footer Note */}
                <div className="border-t border-[#E7E9ED] pt-5">
                    <p className="text-sm font-bold leading-relaxed text-[#111318]">
                        The clearer your requirement, the easier it becomes to
                        compare different quotations against the same
                        transportation need.
                    </p>
                </div>
            </div>

            {/* CTA Button */}
            <div className="mt-5 sm:mt-7">
                <Button
                    href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl bg-[#D61F68] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#BD1859] sm:w-fit"
                >
                    Get Car Rental Quotations in the App
                </Button>
            </div>
        </section>
    );
}