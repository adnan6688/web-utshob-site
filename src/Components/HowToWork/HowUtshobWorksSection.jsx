import React from 'react';


const StepCard = ({
  stepNumber,
  title,
  description,
  variant,
}) => {
  // Card background styling based on variant
  const cardBgClasses = {
    white: "bg-white border border-gray-100",
    pink: "bg-[#FFF0F5] border border-[#FFE4EE]",
    blue: "bg-[#F0F7FF] border border-[#E0EEFF]",
  };
  // Badge pill styling based on variant[cite: 3]
  const badgeClasses = {
    white: 'bg-[#E62E6B] text-white',
    pink: 'bg-[#E62E6B] text-white',
    blue: 'bg-white text-gray-800 font-semibold border border-gray-200',
  };

  return (
    <div
      className={`p-5 rounded-2xl sm:rounded-[18px] flex flex-col justify-between
    transition-[box-shadow,transform] duration-500 ease-out
    shadow-[0_2px_16px_rgba(0,0,0,0.035)]
    hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)]
    ${cardBgClasses[variant]}`}
    >
      <div className='flex flex-col gap-y-3'>
        {/* Step Number Badge */}
        <div
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full   sm:text-sm font-bold flex items-center justify-center  ${badgeClasses[variant]}`}
        >
          {stepNumber}
        </div>

        {/* Step Title */}
        <h3 className="text-lg sm:text-[18px] font-semibold text-gray-900 tracking-normal leading-[145%]">
          {title}
        </h3>

        {/* Step Description */}
        <p className="  sm:text-[13px] text-[#626773] leading-[145%] font-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

export const HowUtshobWorksSection = () => {
  const steps = [
    {
      stepNumber: '01',
      title: 'Choose What You Need',
      description: 'Select the event service you want to arrange.',
      variant: 'white',
    },
    {
      stepNumber: '02',
      title: 'Add Your Requirement',
      description:
        'Provide the event date, location and service specifications. For supported design-based services, choose a design or upload your own reference image.',
      variant: 'pink',
    },
    {
      stepNumber: '03',
      title: 'Receive Quotations',
      description:
        'Relevant service providers can submit quotations based on your requirement.',
      variant: 'blue',
    },
    {
      stepNumber: '04',
      title: 'Compare Your Options',
      description:
        'Compare: Price · Included Items · Excluded Items · Ratings · Reviews · Portfolio',
      variant: 'white',
    },
    {
      stepNumber: '05',
      title: 'Choose a Provider',
      description:
        'Select the quotation and provider that best match your requirement.',
      variant: 'blue',
    },
    {
      stepNumber: '06',
      title: 'Confirm Your Booking',
      description:
        'Confirm your selected service with the required token payment.',
      variant: 'white',
    },
    {
      stepNumber: '07',
      title: 'Coordinate Directly',
      description:
        'After confirmation, communicate directly with your selected provider to coordinate the service.',
      variant: 'pink',
    },
    {
      stepNumber: '08',
      title: 'Complete & Review',
      description:
        'After the service is completed, rate and review your experience.',
      variant: 'white',
    },
  ];

  return (
    <section className="">
      <div className="flex flex-col gap-y-[22px]">
        {/* Exact H2 Heading matching SEO & AEO Hand-off specs */}
        <h2 className="text-3xl sm:text-[38px] font-semibold text-gray-900 tracking-normal leading-[145%] text-left">
          How Utshob Works
        </h2>

        {/* 4-Column Grid Desktop (1440px), 2-Column Tablet (768px), 1-Column Mobile (390px) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-[22px]">
          {steps.map((step) => (
            <StepCard
              key={step.stepNumber}
              stepNumber={step.stepNumber}
              title={step.title}
              description={step.description}
              variant={step.variant}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowUtshobWorksSection;