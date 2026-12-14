
import Navbar from './Navber';
import Footer from './Footer';
import MobileFooter from './MobileFooter';
import { Outlet } from 'react-router';

const Layout = () => {
    return (
        <div className="min-h-screen overflow-x-hidden pb-20 md:pb-0">

            {/* Skip navigation for keyboard and AI agents */}
            <a
                href="#main-content"
                className="sr-only z-[100] rounded-md bg-white px-4 py-3 font-semibold text-[#E62E77] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-2 focus:outline-offset-2 focus:outline-[#E62E77]"
            >
                Skip to main content
            </a>

            <Navbar />

            <main
                id="main-content"
                tabIndex={-1}
                className="mx-auto w-full overflow-x-hidden pt-17 sm:pt-15"
            >
                <Outlet />
            </main>

            <Footer />

            <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
                <MobileFooter />
            </div>

        </div>
    );
};

export default Layout;
