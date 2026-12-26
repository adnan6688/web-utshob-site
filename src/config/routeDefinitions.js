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
    { path: 'car-rental/minibus-rental', file: './pages/Category/CarRental/MiniBus/MiniBusPage.jsx', id: 'minibus_rental' },
    { path: 'car-rental/luxury/', file: './pages/Category/CarRental/LuxuryCar/LuxuryCarPage.jsx', id: 'luxury-rental-section' },
    { path: 'car-rental/sedan/', file: './pages/Category/CarRental/Sedan/SedanRentalpage.jsx', id: 'sedan-rental-section' },

    { path: 'car-rental/wedding/', file: './pages/Category/CarRental/WeddingCar/WeddingCarPage.jsx', id: 'wedding-rental-section' },



    

    // event deocr
    { path: 'event-decoration-wedding-stage', file: './pages/Category/EventDecorSubCategory/WeddingStageDecoration.jsx', id: 'wedding_stage' },
    { path: 'event-decoration/event-decor-holud-stage', file: './pages/Category/EventDecorSubCategory/HoludStagePage.jsx', id: 'Holud_stage' },

    { path: 'event-decoration/event-decor-mehedi-stage', file: './pages/Category/EventDecor/MehediStageDecoration/MehediStagePage.jsx', id: 'event-decoration-mehedi' },
    { path: 'event-decoration/bridal-chamber-decoration', file: './pages/Category/EventDecor/BridalChamber/BridalChamberpage.jsx', id: 'event-decoration-bridal-chamber' },

    


    // photograpy

    { path: 'photography-videography', file: './pages/Category/Photograpy/PhotograpyPage.jsx', id: 'photography-videography' },
    { path: 'wedding-photography', file: './pages/Category/Photograpy/WeddingPhotography.jsx', id: 'photography' },

    { path: 'wedding-shoot', file: './pages/Category/Photograpy/WeddingShoot.jsx', id: 'WeddingShoot' },
    { path: '/photography-videography/birthday-photoshoot/', file: './pages/Category/Photograpy/BirthdayShoot/BirthdayShootPage.jsx', id: 'brithday_shoot' },

    { path: '/photography-videography/baby-kids/', file: './pages/Category/Photograpy/KidsShoot/KidsShootPage.jsx', id: 'kids_shoot' },

    { path: '/photography-videography/lifestyle-photography/', file: './pages/Category/Photograpy/LifeStyleShoot/LifeStyleShoot.jsx', id: 'life_style_shoot' },

    { path: '/photography-videography/corporate-photography/', file: './pages/Category/Photograpy/CorporateShoot/CorporateShootPage.jsx', id: 'CorporateShoot_section' },
    { path: '/photography-videography/product-photography/', file: './pages/Category/Photograpy/ProductShoot/ProductShootPage.jsx', id: 'product_shoot' },

    { path: '/corporate-event-management', file: './pages/Category/Photograpy/CorporateShoot/CorporateEvent/CorporateEventpage.jsx', id: 'CorporateShoot_Event_section' },





    //event rental

    { path: 'event-rental', file: './pages/Category/EventRental/EventRentalPage.jsx', id: 'event-rental-section' },



    // palki
    { path: 'palki-rides-bands', file: './pages/Category/BandParty/BandPartyPage.jsx', id: 'band-party-section' },



    // cake 
    { path: 'cake', file: './pages/Category/Cake/CakePage.jsx', id: 'cake-section' },



    // planner
    { path: 'event-planning', file: './pages/Planner/EventPlanner/EventPlannerPage.jsx', id: 'event_planner' },
    { path: 'birthday-party-planning', file: './pages/Planner/BirthdayPlanner/BirthdayPlannerPage.jsx', id: 'birthday_planner' },
    { path: 'wedding-planning', file: './pages/Planner/WeddingPlanner/WeddingPlannerPage.jsx', id: 'wedding_planner' },



];



export const allSitemapRoutes = [
    ...homeRoutes
]
    .filter(route => route.path !== null)
    .map(route => `/${route.path}`);

allSitemapRoutes.unshift('/');
