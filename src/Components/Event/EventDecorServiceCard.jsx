import React from "react";

const EventDecorServiceCard = ({
  title,
  description,
  image,
  imageAlt,
  linkText,
  link,
  imagePosition = "",
  imageFit = "",
  links: oldLinks,
}) => {
  const cardLinks = Array.isArray(link) && link.length > 0
    ? link
    : Array.isArray(oldLinks) && oldLinks.length > 0
      ? oldLinks
      : typeof link === "object" && link !== null
        ? [link]
        : link
          ? [{ linkText: linkText || `View ${title}`, link }]
          : [];

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E6EB] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)]">
      {/* Image Area */}

      <div className="relative h-[180px] w-full shrink-0 overflow-hidden bg-[#F8F8F8] sm:h-[200px]">
        <img
          src={image}
          alt={imageAlt || title}
          loading="lazy"
          decoding="async"
          style={{
            objectPosition: imagePosition || 'center',
            objectFit: imageFit || 'cover',
          }}
          className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      {/* Content Area */}
      <div className="flex flex-grow flex-col justify-between p-2 sm:p-4">
        <div>
          <h3 className="mb-2 text-[14px] font-semibold leading-normal text-[#111318] sm:text-[18px]">
            {title}
          </h3>

          <p className="mb-3 text-[14px] leading-normal text-[#59606C] sm:mb-4 ">
            {description}
          </p>
        </div>

        {cardLinks.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1">
            {cardLinks.map((item, index) => {
              const label =
                item?.linkText || item?.label || `View ${title}`;

              const href = item?.link || item?.href;

              return href ? (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  className="inline-block text-left text-xs   font-semibold leading-[16px] text-[#E62E77] underline sm:text-[14px]"
                >
                  {label}
                </a>
              ) : (
                <span
                  key={index}
                  className="inline-block text-left text-xs font-semibold leading-[16px] text-[#E62E77] sm:text-[14px]"
                >
                  {label}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDecorServiceCard;