
const WEDDING_PROGRAMS = [
    'Holud',
    'Wedding',
    'Reception',
    'Engagement',
    'Pre-Wedding',
    'Post-Wedding',
];

const WeddingProgramSection = () => {
    return (
        <section className="w-full bg-[#EFFAFF] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
            <div className="mx-auto max-w-[1216px]">

                {/* Top Content */}
                <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[0.85fr_1.9fr] lg:gap-7">

                    {/* Left Heading */}
                    <div>
                        <div className="mb-2 h-[3px] w-[30px] rounded-full bg-[#E62E77]" />

                        <h2 className="max-w-[340px] text-[20px] font-bold leading-[1.2] tracking-[-0.3px] text-[#171B24] sm:text-[22px]">
                            Plan Different Wedding Programs the Way You Need
                        </h2>

                        <p className="mt-2 text-[14px] font-semibold text-[#CC0166] sm:text-[14px]">
                            A wedding is rarely a single shoot.
                        </p>
                    </div>

                    {/* Right Description Card */}
                    <div className="rounded-xl border border-[#DCE5EB] bg-white px-4 py-3 sm:px-5 sm:py-4">
                        <p className="text-[14px] leading-[1.7] text-[#737B84] sm:text-[14px]">
                            Holud, Wedding, Reception, Engagement, Pre-Wedding and Post-Wedding sessions can happen on different dates, at different locations and with different photography or videography requirements.
                        </p>

                        <p className="mt-2 text-[14px] leading-[1.7] text-[#737B84] sm:text-[14px]">
                            With Utshob, you can define each requirement according to the actual program instead of forcing every event into one generic wedding package.
                        </p>
                    </div>
                </div>

                {/* Wedding Program List */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                    {WEDDING_PROGRAMS.map((program) => (
                        <div
                            key={program}
                            className="flex min-h-[34px] items-center justify-center rounded-lg border border-[#DFE7ED] bg-white px-3 py-2 transition-all duration-200 hover:border-[#E62E77] hover:bg-[#FFF5F8]"
                        >
                            <span className="text-center text-[13px] font-medium text-[#CC0166] sm:text-[14px]">
                                {program}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default WeddingProgramSection;
