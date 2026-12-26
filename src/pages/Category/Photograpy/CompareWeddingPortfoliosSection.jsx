
import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

const DEFAULT_PORTFOLIO_IMAGE =
    '/images/weeding_shoot/shoot_hero.webp';

const PORTFOLIO_CHECKLIST = [
    'Wedding portraits',
    'Candid photography',
    'Family/group coverage',
    'Indoor and low-light work',
    'Holud coverage',
    'Video storytelling',
    'Cinematic style',
    'Editing consistency',
];

const PORTFOLIO_IMAGES = [
    {
        image: '/images/weddingPhoto/biye.webp',
        alt: 'Wedding couple portrait photography',
    },
    {
        image: '/images/weddingPhoto/weddingKolakuli.webp',
        alt: 'Candid wedding photography',
    },
    {
        image: '/images/weddingPhoto/holudbiye.webp',
        alt: 'Holud photography coverage',
    },
    {
        image: '/images/weeding_shoot/shoot_hero.webp',
        alt: 'Wedding cinematography and video coverage',
    },
    {
        image: '/images/weddingPhoto/familyring.webp',
        alt: 'Wedding family and group photography',
    },
    {
        image: '/images/weddingPhoto/prewedding.webp',
        alt: 'Pre-wedding couple photography',
    },
];

const CompareWeddingPortfoliosSection = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section className="w-full bg-[#F5F6F8] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="mx-auto max-w-[1216px] rounded-xl border border-[#EEEEEE] bg-white px-4 py-6 sm:px-6 sm:py-7 lg:px-8">

                {/* Heading */}
                <div className="mb-3">
                    <h2 className="text-[19px] font-bold  text-[#171B24] sm:text-3xl">
                        Compare Wedding Portfolios
                    </h2>

                    <p className="mt-2 text-[14px] text-[#737B84] sm:text-[17px]">
                        Review previous work for:
                    </p>
                </div>

                {/* Portfolio Checklist */}
                <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {PORTFOLIO_CHECKLIST.map((item) => (
                        <div
                            key={item}
                            className="flex min-h-[30px] items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-2 py-1.5"
                        >
                            <span className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#E62E77]">
                                <Check
                                    size={9}
                                    strokeWidth={3}
                                    className="text-white"
                                />
                            </span>

                            <span className="text-sm sm:text-base font-medium text-[#30343B]">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Portfolio Gallery */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {PORTFOLIO_IMAGES.map((portfolio) => (
                        <button
                            key={portfolio.alt}
                            type="button"
                            onClick={() => setSelectedImage({
                                ...portfolio,
                                image: portfolio.image || DEFAULT_PORTFOLIO_IMAGE,
                            })}
                            aria-label={`View larger: ${portfolio.alt}`}
                            className="group aspect-[1.85/1] overflow-hidden rounded-lg bg-[#FFF1F6] text-left"
                        >
                            <img
                                src={portfolio.image || DEFAULT_PORTFOLIO_IMAGE}
                                alt={portfolio.alt}
                                width="600"
                                height="325"
                                loading="lazy"
                                decoding="async"
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = DEFAULT_PORTFOLIO_IMAGE;
                                }}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </button>
                    ))}
                </div>

                {/* Gallery Note */}
                <p className="mt-3 text-[14px] leading-relaxed text-[#858585] sm:text-[13px]">
                    Click or tap a portfolio image to view it larger. Portfolio images are previous-work proof, not selectable catalogue designs.
                </p>

                {/* App CTA */}
                <div className="mt-4 flex justify-center">
                    <a
                        href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-[#E62E77] px-5 py-2.5 text-center text-[13px] font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#CC0166] sm:text-[14px]"
                    >
                        See More Wedding Portfolios in the App
                    </a>
                </div>
            </div>

            {/* Image Lightbox */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4"
                    onClick={() => setSelectedImage(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Portfolio image preview"
                >
                    <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Close image preview"
                        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#171B24] transition hover:bg-[#FFF1F6]"
                    >
                        <X size={20} />
                    </button>

                    <img
                        src={selectedImage.image}
                        alt={selectedImage.alt}
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-[85vh] max-w-full rounded-lg object-contain"
                    />
                </div>
            )}
        </section>
    );
};

export default CompareWeddingPortfoliosSection;
