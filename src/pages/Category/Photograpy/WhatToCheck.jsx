import { Check } from "lucide-react";

const checklist = [
    "Similar wedding work",
    "Portfolio consistency",
    "Coverage hours",
    "Team size",
    "Photo/video scope",
    "Final deliverables",
    "Included/excluded items",
    "Delivery commitment",
    "Ratings and reviews",
];

const WhatToCheck = () => {
    return (
        <section className="">
            <div className="">

                <h2 className="mb-5 text-2xl font-bold text-[#222222] sm:text-3xl">
                    What to Check Before Choosing
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {checklist.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 rounded-lg border border-gray-100 bg-[#f9fafb] px-4 py-3 transition-all duration-300 hover:border-[#e62e77]/30 hover:bg-[#fff5f9]"
                        >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e62e77] text-white">
                                <Check size={16} strokeWidth={3} />
                            </span>

                            <p className="text-sm sm:text-base font-medium text-gray-700">
                                {item}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default WhatToCheck;
