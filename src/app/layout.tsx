import {ReactNode} from 'react';
import './globals.css';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import type {Metadata} from 'next';
import '@i18n/localeConfig';

const BASE_URL = 'https://spadeluxe.rs';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Spa Deluxe — Spa & Wellness Centar | Niš, Srbija',
    template: '%s | Spa Deluxe',
  },
  description:
    'Premium spa & wellness centar u Nišu. Masaže, facial tretmani, saune, body tretmani, manikir & pedikir i aromaterapija. Rezervišite termin danas.',
  keywords: [
    'spa Niš',
    'wellness Niš',
    'masaža Niš',
    'facial tretman Niš',
    'sauna Niš',
    'body tretman Niš',
    'manikir Niš',
    'pedikir Niš',
    'aromaterapija Niš',
    'Spa Deluxe',
    'relaksacija Niš',
    'hot stone masaža',
    'jacuzzi Niš',
    'beauty centar Niš',
    'spa centar Srbija',
  ],
  authors: [{name: 'Spa Deluxe', url: BASE_URL}],
  creator: 'Spa Deluxe',
  publisher: 'Spa Deluxe',
  robots: {
    index: true,
    follow: true,
    googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1},
  },
  openGraph: {
    type: 'website',
    locale: 'sr_RS',
    alternateLocale: ['en_US'],
    url: BASE_URL,
    siteName: 'Spa Deluxe',
    title: 'Spa Deluxe — Spa & Wellness Centar | Niš',
    description:
      'Premium spa & wellness centar u Nišu. Masaže, facial tretmani, saune, body tretmani i aromaterapija.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Spa Deluxe — Spa & Wellness Centar Niš',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spa Deluxe — Spa & Wellness Centar | Niš',
    description:
      'Premium spa & wellness centar u Nišu. Masaže, saune, facial tretmani i body tretmani.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      sr: BASE_URL,
      en: BASE_URL,
      'x-default': BASE_URL,
    },
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({children}: Readonly<{children: ReactNode}>) {
  return (
    <html
      lang={'sr'}
      className={'scroll-smooth'}
      suppressHydrationWarning>
      <head>
        <script
          type={'application/ld+json'}
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                '@id': `${BASE_URL}/#website`,
                url: BASE_URL,
                name: 'Spa Deluxe',
                description: 'Premium spa & wellness centar u Nišu.',
                inLanguage: ['sr', 'en'],
                publisher: {
                  '@id': `${BASE_URL}/#spa`,
                },
              },
              {
                '@context': 'https://schema.org',
                '@type': 'HealthAndBeautyBusiness',
                '@id': `${BASE_URL}/#spa`,
                name: 'Spa Deluxe',
                url: BASE_URL,
                image: `${BASE_URL}/logo.svg`,
                logo: `${BASE_URL}/logo.svg`,
                description:
                  'Premium spa & wellness centar u Nišu. Masaže, facial tretmani, saune i body tretmani.',
                email: 'info@spadeluxe.rs',
                telephone: '+38118123456',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'Obrenovićeva 5',
                  addressLocality: 'Niš',
                  addressCountry: 'RS',
                },
                openingHoursSpecification: [
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                    opens: '09:00',
                    closes: '21:00',
                  },
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: 'Sunday',
                    opens: '10:00',
                    closes: '18:00',
                  },
                ],
                priceRange: '$$',
                areaServed: {
                  '@type': 'City',
                  name: 'Niš',
                },
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'Spa & Wellness Usluge',
                  itemListElement: [
                    {'@type': 'Offer', itemOffered: {'@type': 'Service', name: 'Masaže'}},
                    {'@type': 'Offer', itemOffered: {'@type': 'Service', name: 'Facial Tretmani'}},
                    {'@type': 'Offer', itemOffered: {'@type': 'Service', name: 'Body Tretmani'}},
                    {
                      '@type': 'Offer',
                      itemOffered: {'@type': 'Service', name: 'Saune & Vodeni Tretmani'},
                    },
                  ],
                },
                sameAs: ['https://www.instagram.com/spadeluxe.nis'],
              },
            ]),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={
          'flex min-h-full flex-col bg-black/10 transition-colors duration-300 dark:bg-black/90'
        }>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
