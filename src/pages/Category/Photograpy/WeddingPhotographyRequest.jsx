
import React from 'react';

const WeddingPhotographyRequest = ({
    title = 'What You Can Request',

    requests = [
        {
            title: 'Wedding Event Coverage',
            description: 'Capture the agreed parts of the wedding program.',
        },
        {
            title: 'Couple Portraits',
            description: 'Request dedicated bride-and-groom portrait coverage.',
        },
        {
            title: 'Family & Group Photographs',
            description: 'Specify important family or group photographs where required.',
        },
        {
            title: 'Candid Photography',
            description: 'Include candid moments if they are important to you.',
        },
        {
            title: 'Edited Photographs · Album or Print',
            description: 'Define the quantity of output expected. Add album or print requirements where needed.',
        },
    ],
}) => {
    return (
        <section className="w-full px-4 py-7 sm:px-6 sm:py-9">
            <div className="mx-auto max-w-6xl">

                {/* Section Title */}
                <h2 className="mb-4 text-xl font-bold tracking-normal text-[#171C24] sm:text-2xl">
                    {title}
                </h2>

                {/* Request Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                    {requests.map((item, index) => (
                        <div
                            key={`${item.title}-${index}`}
                            className="group min-h-[105px] rounded-r-lg rounded-l-[3px] border border-[#E9E9ED] border-l-[3px] border-l-[#E62E77] bg-white px-3 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2C4D7] hover:border-l-[#E62E77] hover:shadow-[0_5px_16px_rgba(30,30,50,0.06)] sm:px-4 sm:py-4"
                        >
                            <h3 className="text-sm font-bold leading-snug text-[#20242B] transition-colors duration-200 group-hover:text-[#E62E77]">
                                {item.title}
                            </h3>

                            <p className="mt-1.5 text-sm leading-5 text-[#737B86]">
                                {item.description}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default WeddingPhotographyRequest;
