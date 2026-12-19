
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';

import { Toaster } from 'react-hot-toast';
import './index.css';

import Authprovider from './Context/Authprovider.jsx';
import { homepageStructuredData } from './constants/seoHome';

const gtagScript = `
  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag('js', new Date());

  const hostname = window.location.hostname;

  const cookieDomain = hostname.endsWith('.vercel.app')
    || hostname === 'vercel.app'
      ? 'none'
      : 'auto';

  gtag('config', 'G-80CSQ257TF', {
    cookie_domain: cookieDomain,
    send_page_view: true
  });
`;

export default function Root() {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FFF5F7" />

        <title>
          Utshob.xyz | Event Services in Bangladesh | Compare Quotations
        </title>

        <meta
          name="description"
          content="Find event services across Bangladesh with Utshob.xyz. Submit one request, receive quotations, compare providers and book through the Utshob app."
        />

        <link rel="canonical" href="https://www.utshob.xyz/" />

        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Utshob.xyz | Event Services in Bangladesh | Compare Quotations"
        />

        <meta
          property="og:description"
          content="Find event services across Bangladesh with Utshob.xyz. Submit one request, receive quotations, compare providers and book through the Utshob app."
        />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.utshob.xyz/" />

        <meta
          property="og:image"
          content="/utshob-event-services-bangladesh.png"
        />

        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />

        <meta
          property="og:image:alt"
          content="Utshob.xyz - Event Services in Bangladesh"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Utshob.xyz | Event Services in Bangladesh | Compare Quotations"
        />

        <meta
          name="twitter:description"
          content="Find event services across Bangladesh with Utshob.xyz. Submit one request, receive quotations, compare providers and book through the Utshob app."
        />

        <meta
          name="twitter:image"
          content="/utshob-event-services-bangladesh.png"
        />

        <meta
          name="twitter:image:alt"
          content="Utshob.xyz - Event Services in Bangladesh"
        />

        {/* Favicons */}
        <link rel="icon" type="image/png" href="/apple-touch-icon.png" />
        <link
          rel="logo-utsab-icon"
          href="/utshob-event-services-bangladesh.png"
        />
        <link rel="shortcut icon" href="/apple-touch-icon.png" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(homepageStructuredData),
          }}
        />

        {/* Google Analytics 4 */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-80CSQ257TF"
        />

        <script dangerouslySetInnerHTML={{ __html: gtagScript }} />

        <Meta />
        <Links />
      </head>

      <body suppressHydrationWarning>
        <Authprovider>
          <Outlet />
          <Toaster />
        </Authprovider>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
