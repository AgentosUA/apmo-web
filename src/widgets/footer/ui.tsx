import Link from 'next/link';

import { ChangeLanguage } from '@/features/settings/change-language/ui';
import { NotificationSoundToggle } from '@/features/settings/notification-sound';
import { Localize } from '@/shared/ui/quarks/localize/ui';

const legalLinkClass = 'text-white/70! hover:text-white! hover:underline transition-colors';

const Footer = () => {
  return (
    <footer className="mt-auto flex flex-col items-center justify-between gap-4 bg-black/70 text-center min-h-28 px-6 py-6 desktop:flex-row desktop:gap-3 desktop:px-12 desktop:py-0">
      <nav
        aria-label="Legal"
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm desktop:flex-1 desktop:justify-start"
      >
        <Link href="/privacy" className={legalLinkClass}>
          <Localize translationKey="widgets:footer:privacyPolicy" />
        </Link>
        <Link href="/terms" className={legalLinkClass}>
          <Localize translationKey="widgets:footer:termsOfService" />
        </Link>
      </nav>

      <div className="flex flex-col items-center gap-2 text-white w-fit">
        <div>
          <Localize translationKey="widgets:footer:createdBy" />{' '}
          <span className="text-a3-orange">Agentos</span> &{' '}
          <span className="text-a3-orange">XDred</span>
        </div>
        <div>
          <Localize translationKey="widgets:footer:feelFreeToContribute" />{' '}
          <a
            className="hover:underline text-a3-orange!"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/AgentosUA/apmo-web"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="flex items-center justify-end gap-4 shrink-0 desktop:flex-1">
        <NotificationSoundToggle />
        <ChangeLanguage />
      </div>
    </footer>
  );
};

export { Footer };
