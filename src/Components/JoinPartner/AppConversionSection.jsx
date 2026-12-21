
import { APP_DOWNLOAD_URL, REQUEST_HOME } from '../../constants/seoHome';

import mobile from '../../assets/web Images/Hero image/heroimage.webp';
import partnerMobile from '../../assets/uthosob-partner.webp';
import icon from '../../assets/icon.webp';
import appicon from '../../assets/partner.webp';

import Button from '../Shared/Button';
import QRCard from '../QRCard/QRCard';

export const AppConversionSection = ({
  appDownloadUrl = APP_DOWNLOAD_URL,
  requestHomeUrl = REQUEST_HOME,
  title,
  des,
  button1,
  button2,
  button1Url,
  app = '',
  button2Url,
  imageAlt = 'Utshob app for event service requests and quotations',
}) => {
  const isPartner = app === 'partner';

  return (
    <section
      className="w-full overflow-hidden"
      aria-label={title}
    >
      <div
        className="
          mx-auto flex w-full flex-col
          items-center justify-between
          gap-6
          sm:gap-8
          sm:flex-row
          lg:gap-10
          xl:gap-12
        "
      >
        {/* Content Section */}
        <div
          className="
            flex w-full min-w-0 flex-col
            gap-y-4
            lg:w-1/2
            lg:flex-1
          "
        >
          {/* Heading */}
          <h2
            className="
              text-2xl font-bold leading-[1.35]
              tracking-normal text-[#111318]
              sm:text-3xl
              md:text-[3xl]
              lg:text-[3xl]
              xl:text-[3xl]
            "
          >
            {title}
          </h2>

          {/* Description */}
          <p
            className="
              text-sm font-normal leading-relaxed
              text-[#626773]
              sm:text-base
              md:text-lg
            "
          >
            {des}
          </p>

          {/* Actions & QR */}
          <div className="mt-2 w-full lg:max-w-2xl">

            {/* Buttons Parent */}
            <div
              className="
                flex w-full flex-col
                items-start
                gap-3
                sm:flex-row
                sm:flex-wrap
                sm:items-center
              "
            >
              {/* Button 1 */}
              {button1 && (
                <Button
                  img={isPartner ? appicon : icon}
                  onClick={() =>
                    window.open(
                      button1Url || appDownloadUrl,
                      '_blank',
                      'noopener,noreferrer'
                    )
                  }
                  className={`
                    flex w-full min-w-0
                    items-center justify-center
                    gap-x-2
                    rounded-[10px]
                    px-4 py-3
                    text-center
                    text-sm font-semibold
                    leading-5
                    text-white
                    shadow-sm
                    transition-colors duration-200
                    sm:w-fit
                    ${
                      isPartner
                        ? 'bg-[#367A70] hover:bg-[#2D685F]'
                        : 'bg-[#E62E77] hover:bg-[#D0235B]'
                    }
                  `}
                >
                  {button1}
                </Button>
              )}

              {/* Button 2 */}
              {button2 && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={button2Url || requestHomeUrl}
                  className="
                    flex w-full min-w-0
                    items-center justify-center
                    gap-2
                    rounded-[10px]
                    border border-[#367A70]
                    bg-white
                    px-4 py-3
                    text-center
                    text-sm font-semibold
                    leading-5
                    text-[#367A70]
                    shadow-sm
                    transition-colors duration-200
                    hover:bg-[#E8F7F5]
                    sm:w-fit
                  "
                >
                  {isPartner && (
                    <img
                      src={appicon}
                      alt="Partner"
                      className="
                        h-7 w-7 shrink-0
                        rounded-full object-cover
                        sm:h-8 sm:w-8
                      "
                    />
                  )}

                  <span className="whitespace-nowrap">
                    {button2}
                  </span>
                </a>
              )}
            </div>

            {/* QR Card Parent - Same Width as Buttons Parent */}
            <div className="mt-4 hidden w-full sm:block">
              <QRCard
                label={isPartner ? 'Partner APP' : 'Customer APP'}
                title="Scan to download"
                androidText="Android available now"
                iosText="iOS coming soon"
                contentWidth="80%"
                colors={{
                  background: isPartner ? '#E8F7F5' : '#FFF1F6',
                  border: isPartner ? '#367A70' : '#E8D1DB',
                  accent: isPartner ? '#1C4F4A' : '#CC0166',
                  title: '#171717',
                  description: '#6B7280',
                }}
              />
            </div>

          </div>
        </div>

        {/* Image Section */}
        <div
          className="
            flex w-full min-w-0
            items-center justify-center
            lg:w-1/2
            lg:flex-1
            lg:justify-end
          "
        >
          <img
            src={isPartner ? partnerMobile : mobile}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            width="548"
            height="1080"
            className="
              block h-auto w-full
              max-h-[350px]
              max-w-[110px]
              object-contain
              sm:max-h-[400px]
              sm:max-w-[140px]
              md:max-h-[450px]
              md:max-w-[160px]
              lg:max-h-[500px]
              lg:max-w-[180px]
              xl:max-h-[550px]
              xl:max-w-[200px]
            "
          />
        </div>
      </div>
    </section>
  );
};

export default AppConversionSection;
