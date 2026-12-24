
import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../../../Components/Shared/Button';

const ExploreMorePortfolios = ({
    title = 'Explore More Portfolios',

    description = 'The website shows selected previous work. Explore more relevant photographer portfolios in the Utshob app. Portfolio images are previous-work proof for comparison, not selectable catalogue designs.',

    buttonText = 'See More Portfolios in App',


}) => {
    return (
        <section className="w-full rounded-2xl  ">
            <div className="">

                {/* Content */}
                <div className="max-w-5xl">

                    <h2 className="text-2xl font-extrabold tracking-normal text-[#171C24] sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#737B86] sm:text-[15px]">
                        {description}
                    </p>

                    {/* CTA Button */}
                    <div className="mt-5">
                        <a
                            href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#E62E77] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D81B60] hover:shadow-md"
                        >
                            {buttonText}

                            <ArrowRight
                                size={16}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ExploreMorePortfolios;
