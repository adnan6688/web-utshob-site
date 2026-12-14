import Navbar from './Navber';
import Footer from './Footer';
import { Outlet } from 'react-router';
import MobileFooter from './MobileFooter';

const Layout = () => {
    return (
        <div className="min-h-screen overflow-x-hidden pb-20 md:pb-0">
            <Navbar />

            <main
                id="main-content"
                className="mx-auto w-full overflow-x-hidden pt-17 sm:pt-15"
            >
                <Outlet />
            </main>

            <Footer />

            {/* শুধুমাত্র মোবাইল ডিভাইসে নিচে ফিক্সড/স্টিকি থাকবে */}
            <div className="fixed bottom-6 left-0 right-0 z-40  md:hidden">
                <MobileFooter />
            </div>
        </div>
    );
};

export default Layout;