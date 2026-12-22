
const WeddingShootBrandSection = () => {
    const steps = [
        'Define Requirement',
        'Providers Bid',
        'Compare',
        'Book',
    ];

    return (
        <section className="w-full bg-[#EFFAFF] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
            <div className="mx-auto grid max-w-[1216px] grid-cols-1 items-center gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-10">

                {/* Left Content */}
                <div className="w-full">
                    <span className="mb-2 block text-[13px] font-bold uppercase tracking-[1px] text-[#E62E77]">
                        UTSHOB.XYZ
                    </span>

                    <h2 className="mb-2 text-[23px] font-bold leading-normal tracking-[-0.5px] text-[#171B24] sm:text-[27px]">
                        Bangladesh’s Event App
                    </h2>

                    <h3 className="mb-2 text-[15px] font-semibold text-[#171B24] sm:text-[16px]">
                        For Wedding Photography & Videography
                    </h3>

                    <p className="mb-2 max-w-[620px] text-[14px] leading-[1.65] text-[#68717C] sm:text-[13px]">
                        Finding the right photographer and videographer should not mean contacting providers one by one or choosing a fixed package that does not match your actual requirement.
                    </p>

                    <p className="mb-3 max-w-[620px] text-[14px] leading-[1.65] text-[#68717C] sm:text-[13px]">
                        With Utshob.xyz, define the photography, videography or combined service you need and let relevant providers submit quotations based on the same requirement.
                    </p>

                    {/* Brand Message */}
                    <div className="rounded-xl bg-[#FFF0F5] px-3 py-2.5">
                        <p className="text-[14px] font-semibold text-[#24202A]">
                            Event App মানে Utshob.xyz
                        </p>
                        <p className="mt-0.5 text-[14px] font-semibold text-[#CC0166]">
                            ইভেন্টের আয়োজন, এখন এক অ্যাপে।
                        </p>
                    </div>
                </div>

                {/* Right Process Card */}
                <div className="w-full rounded-xl border border-[#E1E8ED] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] sm:p-5 lg:p-4 xl:p-5">
                    <h3 className="mb-4 text-center text-[14px] font-bold leading-snug text-[#171717] sm:text-[16px]">
                        One Request → Multiple Quotations → Compare → Book
                    </h3>

                    <p className="mb-5 text-[14px] leading-[1.7] text-[#777777] sm:text-[14px]">
                        Define your wedding requirement once. Relevant providers can quote against the same requirement so you can compare complete offers before choosing.
                    </p>

                    {/* Steps */}
                    <div className="mb-5 grid grid-cols-4 gap-1.5 sm:gap-2">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="flex min-h-[38px] items-center rounded-md bg-[#FFF1F6] px-2 py-2"
                            >
                                <span className="text-[14px] font-semibold leading-[1.4] text-[#24202A] sm:text-[13px]">
                                    {step}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Message */}
                    <p className="text-[13px] font-medium leading-[1.6] text-[#CC0166] sm:text-[14px]">
                        Website explains and builds confidence. The Utshob app handles the structured requirement, bids, comparison and booking.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default WeddingShootBrandSection;
