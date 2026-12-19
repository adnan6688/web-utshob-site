import { useRef } from 'react';
import { AuthContext } from './AuthContext';

const Authprovider = ({ children }) => {
    const homeRef = useRef(null);
    const eventServicesRef = useRef(null);
    const serviceRef = useRef(null);
    const whyRef = useRef(null);
    const partnerRef = useRef(null);
    const customerRef = useRef(null);
    const howRef = useRef(null);
    const serviceCarOptionsRef = useRef(null);

    const scroll = (value) => {
        const element = value?.current;

        if (!element) {
            console.warn('Scroll target not found:', value);
            return;
        }

        const offset = 96;
        const top =
            element.getBoundingClientRect().top +
            window.scrollY -
            offset;

        window.scrollTo({
            top,
            behavior: 'smooth',
        });
    };

    const info = {
        scroll,
        homeRef,
        eventServicesRef,
        serviceRef,
        whyRef,
        partnerRef,
        customerRef,
        howRef,
        serviceCarOptionsRef,
    };

    return (
        <AuthContext.Provider value={info}>
            {children}
        </AuthContext.Provider>
    );
};

export default Authprovider;