import { useState } from "react";
import { Plus, Minus } from "lucide-react";
const QuestionAns = ({ title, faqs = [], en_Or_bn }) => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <div className="relative flex flex-col gap-y-3 overflow-hidden ">

            <h1 className="text-[34px] font-bold leading-[120%] tracking-normal">
                {title}
            </h1>
            <div data-aos="zoom-out-left" className="">

                <div className="flex flex-col gap-y-3 rounded-xl overflow-hidden  relative">
                    {faqs.map((item, i) => (
                        <div
                            key={i}
                            className={`relative last:border-none ${en_Or_bn === "bn"
                                    ? "bg-[#FFFFFF] p-4 rounded-[14px]"
                                    : ""
                                }`}
                        >
                            <button
                                className="w-full flex justify-between items-center py-4  font-semibold  transition-colors"
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            >
                                <div className="flex items-start gap-1    relative ">

                                    <div className="flex justify-center mt-[7px] sm:mt-[9px] items-center ">
                                        <span className="relative z-10 w-3 h-3 p-1 rounded-full bg-primary border-2 border-white "></span>
                                    </div>



                                    <div className="flex justify-center mt-1  items-center">
                                        <span className="text-[12px] text-left sm:text-[15px] ">{item.q}</span>
                                    </div>

                                </div>

                                {openIndex === i ? (
                                    <Minus className="w-5 h-5 txt" />
                                ) : (
                                    <Plus className="w-5 h-5 txt" />
                                )}
                            </button>

                            <div
                                className={`transition-all   duration-300 ease-in-out overflow-hidden ${openIndex === i ? "max-h-40 pl-4  text-sm" : "max-h-0 p-0"
                                    }`}
                            >

                                {item.a}

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>


    );
};

export default QuestionAns;
