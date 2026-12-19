
import logo from '../assets/apple-touch-icon.png';

const MobileFooter = () => {
    return (
        <div className="block sm:hidden px-1 shadow">
            <div className="flex items-center justify-between gap-2 bg-white px-0 py-2">

                {/* App Information */}
                <div className="flex min-w-0 items-center gap-2">
                    <img
                        className="w-[36px] shrink-0 rounded-lg"
                        src={logo}
                        alt="Utshob app logo"
                        width="180"
                        height="180"
                        loading="lazy"
                        decoding="async"
                    />

                    <div className="min-w-0">
                        <p className="text-[12px] font-semibold">
                            Download App
                        </p>

                        <p className="text-[10px] font-semibold">
                            2,000+ Event Services provided all over Bangladesh
                        </p>
                    </div>
                </div>

                {/* Download Link */}
                <a
                    href="https://play.google.com/store/apps/details?id=xyz.Utshob&pli=1"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download Utshob app from Google Play Store"
                    className="mt-1 inline-flex w-[85px] shrink-0 items-center justify-center rounded-md border-2 px-1 py-1 text-[14px] font-semibold transition-colors hover:bg-[#FFF1F6] focus-visible:outline-2 border-[#E62E77] focus-visible:outline-offset-2 text-[#E62E77]"
                >
                    Download
                </a>

            </div>
        </div>
    );
};

export default MobileFooter;
