

import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const WeddingDesignGallery = ({
    title = "Explore Selected Wedding Stage Designs",

    subtitle = "Selected real Utshob work. Each image keeps a visible caption below the photo and can open in a larger preview.",

    designs = [],

    accentColor = "#E62E77",

}) => {
    const [selectedIndex, setSelectedIndex] = useState(null);

    const selectedDesign =
        selectedIndex !== null ? designs[selectedIndex] : null;

    const closePreview = () => setSelectedIndex(null);

    const showPrevious = () => {
        setSelectedIndex((prev) =>
            prev === 0 ? designs.length - 1 : prev - 1
        );
    };

    const showNext = () => {
        setSelectedIndex((prev) =>
            prev === designs.length - 1 ? 0 : prev + 1
        );
    };


    console.log(designs);

    return (
        <section className="w-full bg-white ">
            <div className="">

                {/* Section Heading */}
                <div className="mb-5">
                    <h2 className="text-xl font-extrabold tracking-normal text-gray-900 sm:text-2xl lg:text-[26px]">
                        {title}
                    </h2>

                    <p className="mt-2 text-sm leading-5 text-gray-500 sm:text-sm">
                        {subtitle}
                    </p>
                </div>

                {/* Gallery Grid */}
                {designs?.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">

                        {designs?.map((design, index) => (
                            <article
                                key={design.id || index}
                                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg"
                            >
                                {/* Image */}
                                <button
                                    type="button"
                                    onClick={() => setSelectedIndex(index)}
                                    className="relative block h-[175px] w-full overflow-hidden bg-gray-100 text-left sm:h-[180] lg:h-[235px]"
                                    aria-label={`View larger: ${design.title}`}
                                >
                                    <img
                                        src={design.image}
                                        alt={design.alt || design.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/20">
                                        <span className="flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-white text-gray-800 opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                                            <ZoomIn size={20} />
                                        </span>
                                    </div>
                                </button>

                                {/* Card Details */}
                                <div className="px-3 py-2.5">
                                    <h3 className="truncate text-[14px] font-bold text-gray-900 sm:text-[14px]">
                                        {design.title}
                                    </h3>

                                    {design.description && (
                                        <p className="mt-1 line-clamp-1 text-[14px] text-gray-500">
                                            {design.description}
                                        </p>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() => setSelectedIndex(index)}
                                        style={{ color: accentColor }}
                                        className="mt-1.5 text-[14px] font-medium transition-opacity hover:opacity-70"
                                    >
                                        View larger
                                    </button>
                                </div>
                            </article>
                        ))}

                    </div>
                ) : (
                    <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
                        <p className="text-sm text-gray-500">
                            No designs available at the moment.
                        </p>
                    </div>
                )}
            </div>

            {/* Image Preview Modal */}
            {selectedDesign && (
                <div
                    className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
                    onClick={closePreview}
                >
                    {/* Close Button */}
                    <button
                        type="button"
                        onClick={closePreview}
                        className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                        aria-label="Close preview"
                    >
                        <X size={24} />
                    </button>

                    {/* Previous */}
                    {designs.length > 1 && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                showPrevious();
                            }}
                            className="absolute left-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:left-5 sm:h-12 sm:w-12"
                            aria-label="Previous image"
                        >
                            <ChevronLeft size={26} />
                        </button>
                    )}

                    {/* Preview Content */}
                    <div
                        className="relative w-full max-w-5xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="overflow-hidden rounded-xl bg-black">
                            <img
                                src={selectedDesign.image}
                                alt={selectedDesign.alt || selectedDesign.title}
                                className="mx-auto max-h-[75vh] w-full object-contain"
                            />
                        </div>

                        <div className="flex items-center justify-between gap-3 px-1 pt-4 text-white">
                            <div className="min-w-0">
                                <h3 className="truncate text-sm font-bold sm:text-base">
                                    {selectedDesign.title}
                                </h3>

                                {selectedDesign.description && (
                                    <p className="mt-1 text-sm text-gray-300">
                                        {selectedDesign.description}
                                    </p>
                                )}
                            </div>

                            <span className="shrink-0 text-sm text-gray-300">
                                {selectedIndex + 1} / {designs.length}
                            </span>
                        </div>
                    </div>

                    {/* Next */}
                    {designs.length > 1 && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                showNext();
                            }}
                            className="absolute right-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:right-5 sm:h-12 sm:w-12"
                            aria-label="Next image"
                        >
                            <ChevronRight size={26} />
                        </button>
                    )}
                </div>
            )}
        </section>
    );
};

export default WeddingDesignGallery;
