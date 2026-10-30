import Button from "../Shared/Button";


export const AppConversionSection = ({
  appDownloadUrl = 'https://www.utshob.xyz/',
  onRequestHome, imageUrl, title, des, button1, button2 }) => {
  return (
    <section className=" overflow-hidden">
      <div className=" flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

        {/* Left Content Column */}
        <div className=" flex flex-col gap-y-3">
          {/* Exact H2 Heading matching SEO & AEO Hand-off specs */}
          <h2 className="text-3xl sm:text-[38px] font-bold text-[#111318] tracking-normal leading-[145%] ">
            {title}
          </h2>

          {/* Subtitle Body Text */}
          <p className="text-base sm:text-lg text-[#626773] font-normal leading-[145%]">
            {des}
          </p>

          {/* CTAs using your custom Button Component */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5">
            {/* Download Utshob -> APP_DOWNLOAD_URL */}
            <a
              href={appDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button className="w-full sm:w-auto px-7 py-3.5 bg-[#E62E77] hover:bg-[#D0235B] text-white font-semibold text-base rounded-[10px] shadow-sm hover:shadow-md active:scale-[0.98]">
                {button1}
              </Button>
            </a>

            {/* Get Quotations -> REQUEST_HOME */}
            <Button
              onClick={onRequestHome}
              className="w-full sm:w-auto px-7 py-3.5 bg-white border border-[#E62E6B] text-[#E62E6B] hover:bg-pink-50 font-semibold text-base rounded-[10px] shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              {button2}
            </Button>
          </div>
        </div>

        {/* Right Side: Empty Placeholder Box (Image jayga khali rakha hoyeche) */}
        <div className="flex-1 flex justify-center lg:justify-end w-full">
          <div className="w-[280px] sm:w-[320px] h-[580px] sm:h-[620px] flex items-center justify-center text-gray-400">
            {/* Ekhane apnar chobi ba onno kichu boshe nite parben */}
            <img src={imageUrl} alt="" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default AppConversionSection;