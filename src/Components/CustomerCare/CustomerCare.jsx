import React from 'react';
import { IoCallOutline } from "react-icons/io5";
const CustomerCare = () => {
    return (
        <div className='space-y-4'>
            <h1 className='text-[20px] sm:text-3xl md:text-4xl lg:text-4xl font-semibold'>24/7 customer care service</h1>
            <h1 className='text-[15px] sm:text-[17px]'>Contact with with Utshob.xyz’s support team</h1>
            <div>

                <div className='flex gap-3'>

                    <button className='sm:px-4  px-2 flex txt justify-center items-center gap-2 py-2 rounded-md border-2 border-rose-500'>

                        <div className='flex justify-center items-center'>
                            <IoCallOutline className='txt' />
                        </div>
                        01575336382</button>
                    <button className='sm:px-6  px-2 flex justify-center text-[15px] items-center bg-primary text-white gap-2 py-2 rounded-lg'>


                        Request Service </button>
                </div>
            </div>
        </div>
    );
};

export default CustomerCare;