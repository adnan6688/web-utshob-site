import { APP_DOWNLOAD_URL, REQUEST_HOME } from '../../constants/seoHome';
import mobile from '../../assets/web Images/Hero image/heroimage.webp';
import icon from '../../assets/icon.webp'
import Button from '../Shared/Button';

export const AppConversionSection = ({
  appDownloadUrl = APP_DOWNLOAD_URL,
  requestHomeUrl = REQUEST_HOME,
  title,
  des,
  button1,
  button2,
  button1Url,
  button2Url,
  imageAlt = 'Utshob app for event service requests and quotations',
}) => {
  return (
    <section
      className="overflow-hidden"
      aria-label={title}
    >
      <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-16">
        {/* Content */}
        <div className="flex w-full flex-col gap-y-3 lg:flex-1">
          <h2 className="text-3xl font-bold leading-[145%] tracking-normal text-[#111318] sm:text-[38px]">
            {title}
          </h2>

          <p className="text-base font-normal leading-[145%] text-[#626773] sm:text-lg">
            {des}
          </p>

          <div className="mt-2 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-start sm:gap-5">
            <Button
              img={icon}
              onClick={() => window.open(button1Url || appDownloadUrl, '_blank', 'noopener,noreferrer')}
              className=" rounded-[10px] px-4 py-2 flex gap-x-2 bg-[#E62E77] text-base font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#D0235B] hover:shadow-md"
            >
              {button1}
            </Button>

            {button2 && (
              <a
                href={button2Url || requestHomeUrl}
                className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#E62E6B] bg-white px-7 py-3.5 text-base font-semibold text-[#E62E6B] shadow-sm transition-colors hover:bg-pink-50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0166] sm:w-auto"
              >
                {button2}
              </a>
            )}
          </div>
        </div>

        {/* Image */}
        <div className="flex w-full flex-1 justify-center lg:justify-end">
          <div className="flex w-full flex-1 justify-center lg:justify-end">
            <img
              src={mobile}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="max-h-[500px] w-full max-w-[320px] object-contain sm:max-w-[380px] lg:max-w-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppConversionSection;