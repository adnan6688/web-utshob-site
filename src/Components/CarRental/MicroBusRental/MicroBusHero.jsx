
import React from 'react';
import Button from '../../Shared/Button';

const defaultContent = {
  title: 'Microbus Rental in Dhaka & Bangladesh',

  descriptions: [
    'Need a Microbus but not sure whether Noah or HiAce is the better fit?',
    'Start with your passenger count, luggage, route and trip requirement instead of choosing only by vehicle name.',
    'Then explore the relevant Noah or HiAce option and submit the actual requirement in the Utshob app.',
  ],

  cta: {
    text: 'Find Microbus Options',
    onClick: null,
  },
};

export default function MicroBusHero({
  content = {},
  className = '',
  styles = {},
}) {
  const data = {
    ...defaultContent,
    ...content,

    descriptions:
      content.descriptions ?? defaultContent.descriptions,

    cta: {
      ...defaultContent.cta,
      ...content.cta,
    },
  };

  return (
    <section
      className={`w-full bg-white text-[#111318] ${className}`}
    >
      <div className={`text-left ${styles.header || ''}`}>

        {/* Heading */}
        <h1
          className={`mb-4 text-2xl font-bold leading-normal tracking-normal text-[#111318] sm:text-3xl ${styles.title || ''}`}
        >
          {data.title}
        </h1>

        {/* Description */}
        <div
          className={`mb-8 max-w-4xl space-y-3 text-sm leading-[145%] text-gray-600 sm:text-base ${styles.description || ''}`}
        >
          {data.descriptions.map((description, index) => (
            <p key={index}>
              {description}
            </p>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          type="button"
          onClick={data.cta.onClick}
          className={`w-full rounded-xl bg-[#E62E77] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors duration-200 hover:bg-[#CC0166] sm:w-fit ${styles.button || ''}`}
        >
          {data.cta.text}
        </Button>

      </div>
    </section>
  );
}
