export const appLayout = './MainLayout/Layout.jsx';

export const homeRoutes = [
    { path: null, file: './pages/Home/Home.jsx', id: 'home' },
    { path: 'privacy-policy', file: './pages/Home/PrivecyPolicy.jsx', id: 'privacy-policy' },
    { path: 'refund', file: './pages/Home/Refund.jsx', id: 'refund' },
    { path: 'terms-and-conditions', file: './pages/Home/TermsAndCondition.jsx', id: 'terms-and-conditions' },
    { path: 'about-us', file: './pages/Home/AboutUs.jsx', id: 'about-us' },

    // Category Routes
    { path: 'event-decoration', file: './pages/Category/EventDecor.jsx', id: 'event-decor' },
    { path: 'car-rental', file: './pages/Category/CarRental/CarRentalCategory.jsx', id: 'car_rental' },




    // car rental

    { path: 'car-rental/decoratore-car-rental', file: './pages/Category/CarRental/DecoratorCarRental/DecoratorCarRentalPage.jsx', id: 'decoratore-car-rental' },
    { path: 'car-rental/noah-rental', file: './pages/Category/CarRental/NoahRental/NoahRentalPage.jsx', id: 'noah-rental' },
    { path: 'car-rental/micro-bus-rental', file: './pages/Category/CarRental/MircobusRental/MicroBusPage.jsx', id: 'micro-bus' },

    // event deocr
    { path: 'event-decoration-wedding-stage', file: './pages/Category/EventDecorSubCategory/WeddingStageDecoration.jsx', id: 'wedding_stage' },


    // photograpy

    { path: 'photography-videography', file: './pages/Category/Photograpy/PhotograpyPage.jsx', id: 'photography-videography' },
    { path: 'wedding-photography', file: './pages/Category/Photograpy/WeddingPhotography.jsx', id: 'photography' },


];

// export const categoryRoutes = [
//     { path: 'event-decoration', file: './pages/Category/EventDecor.jsx', id: 'event-decoration' },
//     { path: 'photography-videography', file: './pages/Category/ServiceCategoryPage.jsx', id: 'photography-videography' },
//     { path: 'rides-band-party', file: './pages/Category/ServiceCategoryPage.jsx', id: 'rides-band-party' },
//     { path: 'cake', file: './pages/Category/ServiceCategoryPage.jsx', id: 'cake' },
//     { path: 'event-rental-support', file: './pages/Category/ServiceCategoryPage.jsx', id: 'event-rental-support' },
//     { path: 'event-decoration-wedding-stage', file: './pages/Category/EventDecorSubCategory/WeddingStageDecoration.jsx', id: 'wedding_stage' },
// ];

// export const carRentalRoutes = [
//     { path: 'car-rental', file: './pages/Category/CarRental/CarRentalCategory.jsx', id: 'car_rental' },
//     { path: 'wedding-car-rental', file: './pages/Category/CarRental/WeddingCarRental/WeddingCarRental.jsx', id: 'wedding-car-rental' },
//     { path: 'micro-bus-rental', file: './pages/Category/CarRental/MircobusRental/MicroBusPage.jsx', id: 'micro-bus' },
//     { path: 'noah-rental', file: './pages/Category/CarRental/NoahRental/NoahRentalPage.jsx', id: 'noah-rental' },
//     { path: 'decoratore-car-rental', file: './pages/Category/CarRental/DecoratorCarRental/DecoratorCarRentalPage.jsx', id: 'decoratore-car-rental' },
//     { path: 'premium-car-rental', file: './pages/Category/CarRental/PremiumCarRental/PremiumCarRentalPage.jsx', id: 'premium-car-rental' },
// ];

export const allSitemapRoutes = [
    ...homeRoutes
]
    .filter(route => route.path !== null)
    .map(route => `/${route.path}`);

allSitemapRoutes.unshift('/');
