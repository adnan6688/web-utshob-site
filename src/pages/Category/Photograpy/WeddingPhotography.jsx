import StageHeroSection from '../../../Components/Event/WeddingStage/StageHeroSection'

import weddingPhotoHero from '../../../../public/images/weddingPhoto/wedding-photo-hero.webp'
import {
    Upload,
    Gavel,
    Scale,
    CalendarCheck,
} from 'lucide-react';
import EventAppIntro from './EventAppIntro';

import {
    FaCalendarDays,
    FaLocationDot,
    FaClock,
    FaCamera,
    FaImages,
    FaUser,
    FaHeart,
    FaUsers,
    FaBookOpen,
    FaPrint,
    FaTruck,
    FaClipboardList,
} from 'react-icons/fa6';


import WeddingRequirementSection from './WeddingRequirementSection';
import WeddingPhotographyRequest from './WeddingPhotographyRequest';
import WeddingDesignGallery from '../EventDecorSubCategory/WeddingDesignGallery';
import ExploreMorePortfolios from './ExploreMorePortfolios';
import HowPhotographersBid from './HowPhotographersBid';
import WeddingStageCompare from '../../../Components/Event/WeddingStage/WeddingStageCompare';
import WeddingPhotographyBookingSteps from './WeddingPhotographyBookingSteps';
import WeddingPhotographyChecklist from './WeddingPhotographyChecklist';
import MultipleWeddingPrograms from './MultipleWeddingPrograms';
import WhyChooseUtshobWeddingPhotography from './WhyChooseUtshobWeddingPhotography';
import EventDecorRealExperience from '../../../Components/Event/EventDecorRealExperience';
import RelatedServices from './RelatedServices';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import Path from '../../../Components/Shared/Path';
import weddingPhoto1 from '../../../../public/images/weddingPhoto/couple.webp'
import kapor from '../../../../public/images/weddingPhoto/kapor.webp'
import weddingStagePhoto from '../../../../public/images/weddingPhoto/weddingStagePhoto.webp'
import kolakuli from '../../../../public/images/weddingPhoto/weddingKolakuli.webp'
import familyPhoto from '../../../../public/images/weddingPhoto/familyPhoto.webp'
import weddnigPhotoBorkone from '../../../../public/images/weddingPhoto/weddnigPhotoBorkone.webp'

const requirements = [
    { label: 'Wedding date', icon: FaCalendarDays },
    { label: 'Venue', icon: FaLocationDot },
    { label: 'Coverage hours', icon: FaClock },
    { label: 'Photographer/team requirement', icon: FaCamera },
    { label: 'Number of photographs', icon: FaImages },
    { label: 'Number of edited photographs', icon: FaImages },
    { label: 'Portrait requirement', icon: FaUser },
    { label: 'Candid coverage', icon: FaHeart },
    { label: 'Family/group coverage', icon: FaUsers },
    { label: 'Album requirement', icon: FaBookOpen },
    { label: 'Print requirement', icon: FaPrint },
    { label: 'Delivery requirement', icon: FaTruck },
    { label: 'Other specifications', icon: FaClipboardList, fullWidth: true },
];





const weddingPhotographyDesigns = [
    {
        id: 1,
        title: 'Wedding couple portrait',
        image: weddingPhoto1,
        alt: 'Professional wedding couple portrait photography',
    },
    {
        id: 2,
        title: 'Wedding candid moment',
        image: kolakuli,
        alt: 'Candid wedding photography capturing emotional moments',
    },
    {
        id: 3,
        title: 'Family group wedding photo',
        image: familyPhoto,
        alt: 'Wedding celebration and family group photography',
    },
    {
        id: 4,
        title: 'Indoor wedding photography',
        image: weddnigPhotoBorkone,
        alt: 'Indoor wedding photography and reception coverage',
    },
    {
        id: 5,
        title: 'Wedding stage photography',
        image: weddingStagePhoto,
        alt: 'Wedding stage and ceremony photography',
    },
    {
        id: 6,
        title: 'Wedding detail photography',
        image: kapor,
        alt: 'Wedding decoration and detail photography',
    },
];





const weddingPhotographyFaqs = [
    {
        q: 'How much does wedding photography cost in Dhaka?',
        a: 'Wedding photography prices vary by coverage hours, photographer count, editing, photo quantity, albums or prints and other requirements.',
    },
    {
        q: 'How many photographers do I need for a wedding?',
        a: 'It depends on the venue, guest count, event schedule and whether several important moments need simultaneous coverage.',
    },
    {
        q: 'How many hours of wedding photography are enough?',
        a: 'Choose coverage according to your actual wedding schedule. A short ceremony and a full-day wedding program require different coverage hours.',
    },
    {
        q: 'What is usually included in a wedding photography package?',
        a: 'Common elements may include photography coverage and edited photographs. Photographer count, RAW files, albums, prints and delivery terms can vary by provider.',
    },
    {
        q: 'Do wedding photographers provide RAW files?',
        a: 'Not every photographer follows the same RAW-file policy. Confirm whether RAW files are included, available at an additional cost or not provided.',
    },
    {
        q: 'How many edited wedding photos will I receive?',
        a: 'The quantity depends on your agreed requirements and the photographer’s quotation. Define your expected output before booking.',
    },
    {
        q: 'How long does wedding photo delivery take?',
        a: 'Delivery timing varies by provider and editing scope. Confirm the expected delivery date or timeline before booking.',
    },
    {
        q: 'How do I find the best wedding photographer in Dhaka?',
        a: 'Compare relevant wedding portfolios, photography style, coverage hours, deliverables, ratings, reviews and quotation scope. The right photographer depends on your requirements.',
    },
    {
        q: 'Is low-budget wedding photography available?',
        a: 'You can request photography according to different scopes and budgets. Compare the actual coverage, edited photos and included services instead of choosing only by the lowest price.',
    },
];




const weddingPhotographyFaqsBn = [
    {
        q: 'ঢাকায় wedding photography-এর খরচ কত?',
        a: 'Coverage hours, photographer count, edited photos-এর সংখ্যা, album/print এবং অন্যান্য requirement অনুযায়ী wedding photography-এর quotation পরিবর্তিত হয়।',
    },
    {
        q: 'বিয়েতে কয়জন photographer দরকার?',
        a: 'Guest count, venue, wedding schedule এবং একই সময়ে কতগুলো গুরুত্বপূর্ণ moment cover করতে হবে তার উপর photographer-এর সংখ্যা নির্ভর করে।',
    },
    {
        q: '৪ ঘণ্টা, ৬ ঘণ্টা নাকি full-day coverage ভালো?',
        a: 'আপনার actual wedding schedule অনুযায়ী coverage duration ঠিক করুন। ছোট ceremony এবং full-day wedding program-এর জন্য coverage requirement আলাদা হতে পারে।',
    },
    {
        q: 'Wedding photography package-এ কী কী থাকে?',
        a: 'Provider অনুযায়ী photography coverage, edited photos, photographer count, album, print এবং RAW file policy আলাদা হতে পারে। Booking-এর আগে quotation-এর scope confirm করুন।',
    },
    {
        q: 'Wedding photography-এর RAW file পাওয়া যাবে?',
        a: 'সব photographer RAW file প্রদান করেন না। কারও ক্ষেত্রে এটি quotation-এর অন্তর্ভুক্ত থাকে, আবার কারও ক্ষেত্রে অতিরিক্ত charge থাকতে পারে। আগে confirm করুন।',
    },
    {
        q: 'Best wedding photographer কীভাবে বাছাই করবো?',
        a: 'Photographer-এর relevant wedding portfolio, photography style, coverage hours, edited photos, ratings, reviews এবং quotation-এর scope তুলনা করে সিদ্ধান্ত নিন। আপনার requirement অনুযায়ী photographer নির্বাচন করুন।',
    },
    {
        q: 'Wedding photography-এর edited photo কতগুলো পাওয়া যাবে?',
        a: 'Edited photo-এর সংখ্যা agreed service scope এবং photographer-এর quotation-এর উপর নির্ভর করে। Booking-এর আগে expected photo quantity নির্ধারণ করে নিন।',
    },
    {
        q: 'Wedding photo delivery পেতে কতদিন লাগে?',
        a: 'Photo editing-এর পর delivery time provider এবং editing scope অনুযায়ী পরিবর্তিত হয়। Booking-এর আগে expected delivery timeline নিশ্চিত করুন।',
    },
    {
        q: 'কম budget-এ wedding photography পাওয়া যাবে?',
        a: 'বিভিন্ন budget এবং requirement অনুযায়ী photography quotation নেওয়া যায়। তবে শুধু কম price না দেখে coverage, edited photos এবং quotation-এ কী কী অন্তর্ভুক্ত আছে তা তুলনা করুন।',
    },
];

export default function WeddingPhotography() {

    const sectionClass =
  'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';
    return (
        <div id='photography'>

            <Path from={'Home / Photography '} to={'Wedding Photograpy'}></Path>

            <div className={`${sectionClass}  sm:py-5 `}>
                <StageHeroSection
                    title="Wedding Photography"
                    subtitle="Find wedding photographers in Dhaka based on your event date, venue, coverage hours and photo requirements."
                    description="Receive quotations from relevant photographers and compare portfolio, coverage, edited-photo deliverables, ratings, reviews and price before booking."
                    steps={[
                        { label: "Define Requirement", icon: Upload },
                        { label: "Get Bids", icon: Gavel },
                        { label: "Compare", icon: Scale },
                        { label: "Book", icon: CalendarCheck },
                    ]}
                    imageUrl={weddingPhotoHero}
                    imageAlt="Wedding photography portfolio featuring professional wedding photographers and wedding moments in Dhaka"
                />

            </div>


            <div>
                <EventAppIntro></EventAppIntro>
            </div>



            <div className={`${sectionClass}  sm:py-5 `}>

                <WeddingRequirementSection
                    title="Your Stage Decoration Should Match Your Vision"
                    subtitle="Every event has different decoration requirements."
                    requirementTitle="Tell Decorators Exactly What You Need"
                    requirements={requirements}
                />
            </div>



            <div className='bg-[#F5F6F8]'>
                <div className={`${sectionClass}  sm:py-5 `}>
                    <WeddingPhotographyRequest></WeddingPhotographyRequest>
                </div>

            </div>


            <div className={`${sectionClass}  sm:py-5 `}>
                <WeddingDesignGallery
                    title="See Real Wedding Photography"
                    subtitle="Review relevant previous work. Look for: Couple portraits · Candid photographs · Family/group photographs · Indoor photography · Low-light work · Stage photography · Colour and editing consistency. Each image can open in a larger preview."
                    designs={weddingPhotographyDesigns}
                />
            </div>




            <div className='bg-[#FFF1F6] mt-4 '>

                <div className={`${sectionClass}  py-5 `}>
                    <ExploreMorePortfolios></ExploreMorePortfolios>
                </div>

            </div>



            <div className={`${sectionClass}  sm:py-5 `}>
                <HowPhotographersBid></HowPhotographersBid>
            </div>


            <div className={`${sectionClass}  sm:py-5 `}>
                <WeddingStageCompare></WeddingStageCompare>
            </div>


            <div className='my-5'>

                <WeddingPhotographyBookingSteps></WeddingPhotographyBookingSteps>


                <WeddingPhotographyChecklist></WeddingPhotographyChecklist>
            </div>


            <div className={`${sectionClass}  sm:py-5 `}>
                <MultipleWeddingPrograms></MultipleWeddingPrograms>
            </div>


            <div className='bg-[#FFF1F6]'>
                <div className={`${sectionClass}  py-5 sm:py-10`}>
                    <WhyChooseUtshobWeddingPhotography></WhyChooseUtshobWeddingPhotography>

                </div>
            </div>


            <div className={`${sectionClass}  py-5 `}>
                <EventDecorRealExperience></EventDecorRealExperience>
            </div>


            <div>
                <RelatedServices></RelatedServices>
            </div>

            <div className={`${sectionClass}  sm:py-5 `}>
                <QuestionAns
                    title="Wedding Photography - FAQs"
                    faqs={weddingPhotographyFaqs}
                    en_Or_bn="en"
                    limit={5}
                />
            </div>



            <div className='bg-[#EDF8FF] py-4  mt-4'>
                <div className={`${sectionClass}  sm:py-5 `}>
                    <QuestionAns
                        title="Wedding Photography নিয়ে  প্রশ্ন ও উত্তর"
                        faqs={weddingPhotographyFaqsBn}
                        en_Or_bn="bn"
                        limit={5}
                    />
                </div>
            </div>


        </div>
    )
}
