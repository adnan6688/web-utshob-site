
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
        <section className="w-full bg-white px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">

                <h2 className="mb-5 text-2xl font-bold text-[#222222] sm:text-3xl">
                    What to Check Before Choosing
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {checklist.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 rounded-lg border border-gray-100 bg-[#f9fafb] px-4 py-3 transition-all duration-300 hover:border-[#e62e77]/30 hover:bg-[#fff5f9]"
                        >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e62e77] text-[11px] font-bold text-white">
                                ✓
                            </span>

                            <p className="text-sm font-medium text-gray-700">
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
