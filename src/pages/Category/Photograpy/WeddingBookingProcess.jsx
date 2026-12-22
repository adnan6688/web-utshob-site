
const bookingSteps = [
    {
        number: "01",
        title: "Choose the Wedding Service",
        description: "Select the relevant program or shoot.",
    },
    {
        number: "02",
        title: "Define the Requirement",
        description: "Add date, venue, duration and deliverables.",
    },
    {
        number: "03",
        title: "Receive Provider Bids",
        description: "Relevant providers submit quotations.",
    },
    {
        number: "04",
        title: "Compare",
        description: "Review price, scope, portfolio, ratings and reviews.",
    },
    {
        number: "05",
        title: "Choose",
        description: "Select the preferred provider.",
    },
    {
        number: "06",
        title: "Confirm",
        description: "Confirm with the required token payment.",
    },
    {
        number: "07",
        title: "Coordinate",
        description: "Communicate directly after booking confirmation.",
    },
    {
        number: "08",
        title: "Complete & Review",
        description: "Receive the agreed deliverables and review the provider.",
    },
];

const WeddingBookingProcess = () => {
    return (
        <section className="w-full bg-[#effaff] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Heading */}
                <div className="mb-5">
                    <h2 className="text-2xl font-bold  text-[#171717] sm:text-3xl">
                        How Wedding Photography & Videography Booking Works
                    </h2>

                    <p className="mt-2 text-[13px] font-medium text-gray-500 sm:text-[15px]">
                        One Request <span className="mx-1">›</span>
                        Multiple Quotations <span className="mx-1">›</span>
                        Compare <span className="mx-1">›</span>
                        Book
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

                    {bookingSteps.map((step) => (
                        <div
                            key={step.number}
                            className="group min-h-[65px] rounded-lg border border-[#edf0f3] bg-white px-3 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e62e77]/30 hover:shadow-md"
                        >
                            {/* Step Number */}
                            <span className="mb-1.5 inline-flex rounded-full bg-[#e62e77] px-2 py-[2px] text-[13px] font-bold leading-none text-white">
                                {step.number}
                            </span>

                            {/* Title */}
                            <h3 className="text-[14px] font-bold leading-normal text-[#222222] sm:text-[13px]">
                                {step.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-1 text-[13px] leading-[1.5] text-gray-500 sm:text-[13px]">
                                {step.description}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default WeddingBookingProcess;
