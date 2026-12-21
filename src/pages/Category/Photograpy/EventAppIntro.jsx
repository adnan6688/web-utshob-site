
import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const EventAppIntro = ({
    title = "Bangladesh’s Event App",
    cardTitle = "Wedding Photography through Utshob",
    description = "Define your wedding photography requirement, receive quotations from relevant photographers, and compare service scope, portfolio, ratings, reviews and price before booking.",
    steps = [
        "One Request",
        "Multiple Quotations",
        "Compare",
        "Book",
    ],
}) => {
    return (
        <section className="w-full overflow-hidden rounded-2xl bg-[#EDF8FE] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-5">
                    <span className="mb-2 inline-block text-[14px] font-bold uppercase tracking-wider text-[#E62E77]">
                        UTSHOB.XYZ
                    </span>

                    <h2 className="text-2xl font-extrabold tracking-normal text-[#171C24] sm:text-3xl">
                        {title}
                    </h2>
                </div>

                {/* Content Card */}
                <div className="rounded-2xl border border-[#E1E8EF] bg-white p-5 shadow-[0_5px_20px_rgba(30,64,100,0.04)] sm:p-7">

                    <div className="max-w-5xl">

                        {/* Card Title */}
                        <div className="mb-2 flex items-center gap-2">
                            <Sparkles
                                size={17}
                                className="shrink-0 text-[#E62E77]"
                            />

                            <h3 className="text-base font-bold text-[#20242B] sm:text-lg">
                                {cardTitle}
                            </h3>
                        </div>

                        {/* Description */}
                        <p className="text-sm leading-6 text-[#69717D] sm:text-[15px]">
                            {description}
                        </p>

                        {/* Process Flow */}
                        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
                            {steps.map((step, index) => (
                                <React.Fragment key={step}>
                                    <span className="text-sm font-semibold text-[#E62E77] sm:text-sm">
                                        {step}
                                    </span>

                                    {index !== steps.length - 1 && (
                                        <ArrowRight
                                            size={13}
                                            className="text-[#E62E77]"
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        {/* Footer Content */}
                        <div className="mt-5 border-t border-slate-100 pt-4">
                            <p className="text-sm font-medium text-[#303640]">
                                Event App মানেই Utshob.xyz
                            </p>

                            <p className="mt-2 text-sm font-medium text-[#59616D]">
                                ইভেন্টের আয়োজন, এখন এক অ্যাপেই।
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default EventAppIntro;
