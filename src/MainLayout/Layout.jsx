import React from 'react';
import Navbar from './Navber';
import Footer from './Footer';
import { Outlet } from 'react-router';
import SEOLocation from '../Components/Shared/Location/SEOLocation';
import MobileFooter from './MobileFooter';

const Layout = () => {


    return (
        <div>
            <Navbar />




            <div className='min-h-[calc(100vh-370px)]  p-2 sm:p-0 mx-auto'>

                <SEOLocation></SEOLocation>
                <Outlet />
            </div>

            <Footer />

            <div className=' sticky bottom-6'>
                <MobileFooter></MobileFooter>
            </div>
        </div>
    );
};

export default Layout;
