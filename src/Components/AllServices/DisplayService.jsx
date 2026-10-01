import React from 'react';

const DisplayService = ({ item }) => {
    return (
        //     <div
        //         className={`rounded-xl overflow-hidden transition duration-500 
        // ${type === "service"
        //                 ? "bg-white shadow-md sm:max-w-[300px] h-[210px] sm:h-[300px] flex flex-col"
        //                 : "border border-gray-200 py-2 sm:h-[18vh] max-w-[320px] md:h-[250px] flex flex-col justify-center items-center"
        //             }`}
        //     >
        //         <div
        //             className={`flex justify-center items-center 
        //             ${type === "service" ? "h-[220px] w-full" : ""}
        //             `}
        //         >
        //             <img
        //                 className={`transform hidden sm:block hover:scale-105 hover:brightness-105 transition duration-500 ease-in-out 
        //     ${type === "service" ? "h-full w-full object-cover  " : "object-contain"}
        //   `}
        //                 src={item?.img}
        //                 alt={item?.title || "image"}
        //             />


        //             <img
        //                 className={`transform block sm:hidden hover:scale-105 hover:brightness-105 transition duration-500 ease-in-out 
        //     ${type === "service" ? "h-full w-full object-cover" : "object-contain"}
        //   `}
        //                 src={item?.image2}
        //                 alt={item?.title || "image"}
        //             />


        //         </div>

        //         <div className={`flex justify-center ${type !== "service" ? "mt-2" : "py-2 "}`}>
        //             <p
        //                 className={`text-[11px] md:text-[15px] font-medium  
        //                     ${type === "service" ? "py-3" : "sm:text-[11px] text-center"}
        //                 `}
        //             >
        //                 {item?.title}
        //             </p>
        //         </div>
        //     </div>
        <div className="rounded-xl overflow-hidden bg-white shadow-md sm:max-w-[300px] h-[210px] sm:h-[300px] flex flex-col transition duration-500">
            <div className="flex justify-center items-center h-[220px] w-full">
                <img
                    className="transform  hover:scale-105 hover:brightness-105 transition duration-500 ease-in-out h-full w-full object-cover"
                    src={item?.img}
                    alt={item?.title || "image"}
                />
              
            </div>
            <div className="flex justify-center py-2">
                <p className="text-[11px] md:text-[15px] font-medium py-3">{item?.title}</p>
            </div>
        </div>
    );
};

export default DisplayService;
