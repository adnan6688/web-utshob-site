
import React from 'react';

const DEFAULT_USES_DATA = {
  title: 'Popular Microbus Uses',

  subtitle: '',

  uses: [
    'Wedding guests',
    'Family trips',
    'Tours',
    'Corporate/team transportation',
    'Event transport',
    'Picnics and group outings',
  ],

  footerText: '',

  bgColor: 'bg-[#F3F4F6]',
};

export default function PopularMicrobusUses({
  data = {},
}) {
  const content = {
    ...DEFAULT_USES_DATA,
    ...data,
  };

  const {
    title,
    subtitle,
    uses = [],
    footerText,

  } = content;

  return (
    <section
      className={`w-full`}
    >
      <div className="">

        {/* Section Heading */}
        <div className="mb-5">
          <h2 className="text-xl font-bold tracking-normal text-[#202536] sm:text-2xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm leading-6 text-[#747B87] sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {/* Uses Grid */}
        {uses.length > 0 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {uses.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex min-h-[48px] items-center rounded-lg border border-[#E5E7EB] bg-white px-4 py-3  transition-all duration-200 hover:border-[#E62E77]/40 "
              >
                <span className="mr-2 text-sm font-semibold text-[#202536]">
                  •
                </span>

                <span className="text-xs font-medium leading-5 text-[#202536] sm:text-sm">
                  {item}
                </span>
              </div>
            ))}

          </div>
        )}

        {/* Optional Footer */}
        {footerText && (
          <p className="mt-5 text-sm leading-6 text-[#747B87]">
            {footerText}
          </p>
        )}

      </div>
    </section>
  );
}
