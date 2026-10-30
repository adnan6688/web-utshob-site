import React from 'react';
import { IoCallOutline } from "react-icons/io5";
import Button from '../Shared/Button';
const CustomerCare = () => {
    return (
        <div className='space-y-4'>
            <h2 className='text-[20px] sm:text-3xl md:text-4xl lg:text-4xl font-semibold'>Need Help Using Utshob?</h2>
            <h1 className='text-[15px]  text-[#626773]'>Our customer care team can help you understand how to create a request, compare quotations or manage a confirmed booking.</h1>
            <div>

                <div className='flex gap-3'>
                    <Button className='sm:px-6  px-2 flex justify-center text-[15px] items-center bg-[#E62E77] text-white gap-2 py-2 rounded-lg'>
                        Contact Customer Care</Button>
                </div>
            </div>
        </div>
    );
};

export default CustomerCare;