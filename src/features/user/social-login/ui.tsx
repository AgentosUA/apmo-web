'use client';

import { observer } from 'mobx-react-lite';
import { useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { FaSteam } from 'react-icons/fa';

import { userEntity } from '@/entities/user/model';
import { api, type AuthProvider } from '@/shared/sdk';
import { GoogleLogo } from '@/shared/ui/atoms/google-logo';
import { Localize } from '@/shared/ui/quarks/localize/ui';
import { cn } from '@/shared/utils/cn';

const VtgIcon = ({ className }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="/vtg-logo.webp"
    alt=""
    aria-hidden
    className={cn('inline-block size-6 object-contain', className)}
  />
);

/** Icon and name of each sign-in method. */
const PROVIDERS: Record<AuthProvider, { name: string; icon: ReactNode }> = {
  google: { name: 'Google', icon: <GoogleLogo className="size-[18px]" /> },
  steam: { name: 'Steam', icon: <FaSteam aria-hidden /> },
  vtg: { name: 'VTG', icon: <VtgIcon /> },
};

const providerButtonClass =
  'relative flex items-center justify-center gap-2.5 h-10 w-full px-4 text-sm uppercase tracking-[0.06em] text-white bg-black/60 border border-solid border-white/15 hover:border-a3-orange hover:bg-black/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-a3-orange transition-colors';

/**
 * "Continue with Google", styled per Google's Sign-In branding guidelines
 * (https://developers.google.com/identity/branding-guidelines), dark theme:
 * #131314 fill, 1px #8E918F stroke, #E3E3E3 text, Roboto Medium 14px / 20px,
 * 40px height, 12px side padding, unmodified 20px "G" logo 10px from the text,
 * text in Google's wording and casing. Required for OAuth app verification —
 * don't restyle it to match the rest of the UI.
 */
const GoogleSignInButton = ({ href, disabled }: { href: string; disabled?: boolean }) => {
  const { t } = useTranslation();

  return (
    <a
      href={href}
      aria-disabled={disabled}
      className={cn(
        'group relative flex items-center justify-center h-10 w-full px-3 overflow-hidden',
        'rounded-[4px] border border-solid border-[#8E918F] bg-[#131314] text-[#E3E3E3]!',
        'font-google text-sm leading-5 font-medium tracking-[0.25px] normal-case whitespace-nowrap',
        'transition-shadow hover:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_1px_rgba(0,0,0,0.15)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3E3E3]/60',
        disabled && 'pointer-events-none border-[#8E918F]/40 bg-[#131314]/60 text-[#E3E3E3]/40!'
      )}
    >
      {/* Hover / focus / press state layer, as in Google's own button. */}
      <span
        aria-hidden
        className="absolute inset-0 bg-white opacity-0 transition-opacity group-hover:opacity-[0.08] group-focus-visible:opacity-[0.12] group-active:opacity-[0.12]"
      />
      <span className={cn('relative mr-2.5', disabled && 'opacity-40')}>
        <GoogleLogo />
      </span>
      <span className="relative truncate">{t('pages:auth:continueWithGoogle')}</span>
    </a>
  );
};

/**
 * "Continue with Google / Steam / VTG". Plain links: the API redirects to the
 * provider and back to `/auth/callback`. Renders nothing when the server has
 * no external sign-in configured.
 */
const SocialLogin = observer(({ disabled }: { disabled?: boolean }) => {
  const { i18n } = useTranslation();
  const { providers } = userEntity;

  useEffect(() => {
    void userEntity.loadProviders();
  }, []);

  if (!providers?.length) return null;

  // Google has its own branded button; the rest share the site style.
  const google = providers.includes('google');
  const others = providers.filter((provider) => provider !== 'google');

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.12em] text-white/40">
        <span className="h-px flex-1 bg-white/10" aria-hidden />
        <Localize translationKey="pages:auth:orContinueWith" />
        <span className="h-px flex-1 bg-white/10" aria-hidden />
      </div>
      {google && (
        <GoogleSignInButton
          href={api.auth.getOAuthLoginUrl('google', i18n.language)}
          disabled={disabled}
        />
      )}
      {others.length > 0 && (
        <div
          className={cn(
            'grid gap-2',
            others.length > 1 && 'tablet:grid-cols-[repeat(auto-fit,minmax(0,1fr))]'
          )}
        >
          {others.map((provider) => (
            <a
              key={provider}
              href={api.auth.getOAuthLoginUrl(provider, i18n.language)}
              className={cn(providerButtonClass, disabled && 'pointer-events-none opacity-50')}
              aria-disabled={disabled}
            >
              <span className="text-base">{PROVIDERS[provider].icon}</span>
              {PROVIDERS[provider].name}
            </a>
          ))}
        </div>
      )}
    </div>
  );
});

export { PROVIDERS as AUTH_PROVIDER_META, GoogleSignInButton, SocialLogin, VtgIcon };
