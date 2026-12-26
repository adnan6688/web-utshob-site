import { Phone } from 'lucide-react';

import Button from '../Shared/Button';
const CustomerCare = () => {
    return (
        <div id="customer-care" className='space-y-4'>
            <h2 className='text-[20px] sm:text-3xl md:text-3xl lg:text-3xl font-semibold'>Need Help Using Utshob?</h2>
            <p className='text-[15px] text-[#626773]'>Contact Utshob.xyz support for help with requests, quotations or confirmed bookings.</p>
            <div>
                <div className='flex gap-3  items-center'>
                    <div
                        className="border w-full sm:w-auto border-[#DF266F] text-[#DF266F] bg-white sm:px-6 px-3 py-2 text-[15px] rounded-xl flex items-center justify-center gap-2 font-medium"
                    >
                        <Phone className="w-4 h-4" />
                        <span>01575 336382</span>
                    </div>

                    <Button href={'https://play.google.com/store/apps/details?id=xyz.Utshob'} target='_blank' className='bg-[#DF266F] w-full sm:w-auto hover:bg-[#c41e5e] text-white sm:px-6 px-3 py-2 text-[15px] rounded-xl flex items-center justify-center font-medium transition-colors'>
                        Request Service
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default CustomerCare;