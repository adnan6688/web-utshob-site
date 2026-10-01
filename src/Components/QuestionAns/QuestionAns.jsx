import { useState } from "react";
import { Plus, Minus } from "lucide-react";
const QuestionAns = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            q: "Download the app and sign up",
            a: "Start by downloading the Utshob.xyz app from your device’s playstore. Once installed, create your account by signing up with your  phone number.",
        },
        {
            q: "Search and select the service you need",
            a: "Browse through the wide range of available services — whether it’s  event decoration, Photography and videography or more. Use filters or search keywords to find exactly what you’re looking for.",
        },
        {
            q: "Submit your request",
            a: "After selecting your desired service, fill in the required details (like date, time, location, and service details) and submit your request instantly. The system will circulate to all suitable service providers of your desired categories.",
        },
        {
            q: "Book service fit with your budget",
            a: "You’ll see a lot of bids from service providers of your desired category. Choose the provider that best matches your budget without compromising on quality.",
        },
        {
            q: "Service provider will take care rest of.",
            a: "Once booked, the professional service provider will contact you to confirm details and handle everything , from preparation to execution , so you don’t have to worry.",
        },
        {
            q: "Enjoy your special day with your favourite ones",
            a: "Sit back, relax, and enjoy your day while the experts take care of the service. Whether it’s a Wedding, birthday, anniversary, or family gathering, Utshob.xyz helps make it memorable.",
        },
    ];


    return (
        <div className="relative overflow-hidden ">
            <div data-aos="zoom-out-right" className="my-5">
                <h1 className="text-[20px] sm:text-3xl md:text-4xl font-semibold">How to use Utshob.xyz app</h1>
                <h1 className="text-[10px] sm:text-[13px]">Easily book any service, anytime, directly from Utshob.xyz app</h1>
            </div>
            <div data-aos="zoom-out-left" className="">

                <div className=" rounded-xl overflow-hidden  relative">
                    {faqs.map((item, i) => (
                        <div
                            key={i}
                            className=" last:border-none   relative "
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
