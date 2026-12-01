import type { Metadata } from 'next';
import { Roboto, Roboto_Condensed } from 'next/font/google';
import { cookies } from 'next/headers';

import { isLanguage } from '@/shared/lib/i18n/lib';
import { StoreProvider } from '@/entities/store';
import { Toaster } from '@/shared/ui/organisms/toaster';

import '@/shared/ui/styles/global.css';

import '../processes/axios';
import { LanguageOnboarding } from '@/features/settings/change-language/ui';
import { BootProvider } from '@/widgets/boot';

const roboto = Roboto_Condensed({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-roboto',
  style: 'normal',
  preload: true,
  weight: ['100', '300', '400', '500', '700', '900'],
  display: 'swap',
});

/** Roboto Medium for the "Continue with Google" button (Google branding guidelines). */
const robotoGoogle = Roboto({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-roboto-gsi',
  weight: ['500'],
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  title: 'Arma Plan Maker Online: Create your plan for Arma 3!',
  description: 'Create your plan for Arma 3!',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookiesStore = await cookies();

  const savedLocale = cookiesStore.get('locale')?.value;

  const initial = {
    // undefined = the user hasn't picked a language yet -> language picker opens on start
    settingsLocale: isLanguage(savedLocale) ? savedLocale : undefined,
  };

  return (
    <html
      lang={initial.settingsLocale === 'cz' ? 'cs' : (initial.settingsLocale ?? 'en')}
      className={`${roboto.variable} ${robotoGoogle.variable}`}
    >
      <head>
        <link rel="apple-touch-icon" sizes="120x120" href="/apple-touch-icon.png" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#e0483e" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="theme-color" content="#000000" />
        {/* <!-- Primary Meta Tags --> */}
        <title>Arma Plan Maker Online: Create your plan for Arma 3!</title>
        <meta name="title" content="Arma Plan Maker Online: Create your plan for Arma 3!" />
        <meta name="description" content="Create your plan for Arma 3!" />

        {/* <!-- Open Graph / Facebook --> */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://arma-plan-maker.com" />
        <meta property="og:title" content="Arma Plan Maker Online: Create your plan for Arma 3!" />
        <meta property="og:description" content="Create your plan for Arma 3!" />
        <meta property="og:image" content="/preview.jpg" />

        {/* <!-- Twitter --> */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="/preview.jpg" />
        <meta
          property="twitter:title"
          content="Arma Plan Maker Online: Create your plan for Arma 3!"
        />
        <meta property="twitter:description" content="Create your plan for Arma 3!" />
        <meta property="twitter:image" content="/preview.jpg" />
      </head>
      <body>
        <Toaster />

        <StoreProvider initial={initial}>
          <BootProvider>{children}</BootProvider>
          <LanguageOnboarding />
        </StoreProvider>
      </body>
    </html>
  );
}
