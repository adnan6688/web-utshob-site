
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa6";

const QuestionAns = ({
    title,
    faqs = [],
    en_Or_bn,
    limit = 5,
}) => {
    const [openIndex, setOpenIndex] = useState(0);
    const [showAll, setShowAll] = useState(false);

    const visibleFaqs = showAll
        ? faqs
        : faqs.slice(0, limit);

    return (
        <div className="relative flex flex-col gap-y-3 overflow-hidden">

            <h2 className="text-[34px] font-bold leading-[120%] tracking-normal">
                {title}
            </h2>

            <div data-aos="zoom-out-left">

                <div className="flex flex-col gap-y-3 rounded-xl overflow-hidden relative">

                    {visibleFaqs.map((item, i) => (
                        <div
                            key={i}
                            className={`relative p-4 ${en_Or_bn === "bn"
                                    ? "bg-[#FFFFFF] rounded-[14px]"
                                    : "border border-[#D6E5E2] rounded-[14px]"
                                }`}
                        >
                            <button
                                type="button"
                                className="w-full flex justify-between items-center py-4 font-semibold transition-colors"
                                onClick={() =>
                                    setOpenIndex(openIndex === i ? null : i)
                                }
                            >
                                <div className="flex items-start gap-1 relative">
                                    <div className="flex justify-center mt-1 items-center">
                                        <h3 className="text-[12px] text-left sm:text-[15px]">
                                            {item.q}
                                        </h3>
                                    </div>
                                </div>

                                <div className="flex h-6 w-6 text-white shrink-0 items-center justify-center rounded-full bg-[#DF266F]">
                                    {openIndex === i ? (
                                        <Minus className="h-4 w-4" />
                                    ) : (
                                        <Plus className="h-4 w-4" />
                                    )}
                                </div>
                            </button>

                            <p
                                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === i
                                        ? "max-h-40 pl-4 text-sm"
                                        : "max-h-0 p-0"
                                    }`}
                            >
                                {item.a}
                            </p>
                        </div>
                    ))}

                </div>

                {/* Show More / Less */}
                {faqs.length > limit && (
                    <button
                        type="button"
                        onClick={() => {
                            setShowAll(!showAll);
                            setOpenIndex(null);
                        }}
                        className="mt-4 inline-flex items-center gap-2 p-4 rounded-[10px] border border-[#CC0166] bg-white text-[#CC0166] text-sm font-semibold cursor-pointer transition-all hover:bg-[#FFF1F6]"
                    >
                        {showAll ? (
                            <>
                                Show Less <FaArrowUp size={12} />
                            </>
                        ) : (
                            <>
                                Show more questions <FaArrowDown size={12} />
                            </>
                        )}
                    </button>
                )}

            </div>
        </div>
    );
};

export default QuestionAns;
