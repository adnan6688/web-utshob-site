import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  variant?: 'pink' | 'blue';
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  variant = 'pink',
}) => {
  const isPink = variant === 'pink';

  return (
    <div
      className={`flex flex-col gap-y-3 justify-between p-5 rounded-2xl sm:rounded-3xl transition-shadow duration-200 ${
        isPink
          ? 'bg-white shadow-sm hover:shadow-md'
          : 'bg-[#F0F7FF] border border-[#E0EEFF] shadow-sm hover:shadow-md'
      }`}
    >
      <div>
        {/* Checkmark Icon Badge */}
        <div
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center mb-5 sm:mb-6 ${
            isPink
              ? 'bg-[#E62E6B] text-white'
              : 'bg-[#E3F0FC] text-[#2563EB]'
          }`}
          aria-hidden="true"
        >
          <svg
            className={`w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[3]`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Card Title */}
        <h3 className="text-lg sm:text-[18px] font-semibold text-gray-900 tracking-tight leading-snug mb-2.5 sm:mb-3">
          {title}
        </h3>

        {/* Card Description */}
        <p className="text-sm sm:text-[13px] text-[#626773] leading-[145%] tracking-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

export const WhyUseUtshobSection: React.FC = () => {
  const features: Array<{
    title: string;
    description: string;
    variant: 'pink' | 'blue';
  }> = [
    {
      title: 'One Request, Multiple Quotations',
      description:
        'Submit your requirement once and receive quotations from relevant service providers.',
      variant: 'pink',
    },
    {
      title: 'Choose a Design or Upload Your Own',
      description:
        'For supported design-based services, start with an available design or your own reference image.',
      variant: 'pink',
    },
    {
      title: 'Compare Service Scope, Not Just Price',
      description:
        'See what providers include and exclude so you can understand what each quotation actually covers.',
      variant: 'blue',
    },
    {
      title: 'Check Provider Information',
      description:
        'Compare ratings, reviews and portfolios where available before making your decision.',
      variant: 'pink',
    },
    {
      title: 'Book One Service or Combine Several',
      description:
        'Request only the service you need or arrange multiple services for the same event.',
      variant: 'pink',
    },
    {
      title: 'Plan Different Programs Separately',
      description:
        'Create separate requirements for programs on different dates, such as Holud, Wedding and Reception.',
      variant: 'blue',
    },
  ];

  return (
    <section className="py-[64px]">
      <div className="flex flex-col gap-y-[22px]">
        {/* Exact H2 Heading matching SEO & AEO Hand-off specs */}
        <h2 className="text-2xl sm:text-[38px] font-bold text-[#111318]  tracking-normal">
          Why Use Utshob for Event Services?
        </h2>

        {/* Responsive Grid Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              variant={feature.variant}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUseUtshobSection;