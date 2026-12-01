'use client';

import dayjs from 'dayjs';
import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { LEGAL } from '@/shared/config/legal';
import { isLanguage, Language } from '@/shared/lib/i18n/lib';
import { Paper } from '@/shared/ui/atoms/paper';
import { Localize } from '@/shared/ui/quarks/localize/ui';
import { CONTENT_SECTION_CLASS, ContentPage } from '@/widgets/content-page';

import { privacyContent } from './content/privacy';
import { termsContent } from './content/terms';
import type { LegalBlock, LegalDocumentKind } from './types';

const CONTENT = { privacy: privacyContent, terms: termsContent };

const TITLE_KEY: Record<LegalDocumentKind, string> = {
  privacy: 'widgets:footer:privacyPolicy',
  terms: 'widgets:footer:termsOfService',
};

const linkClass = 'text-a3-orange! hover:underline break-words';

/** `[label](url)`, `**bold**`, `` `code` `` and `{email}` / `{github}` placeholders. */
const renderInline = (text: string): ReactNode[] => {
  const prepared = text
    .replaceAll('{email}', `[${LEGAL.contactEmail}](mailto:${LEGAL.contactEmail})`)
    .replaceAll('{github}', LEGAL.githubIssuesUrl);

  const parts = prepared.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g);

  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith('/')) {
        return (
          <Link key={index} href={href} className={linkClass}>
            {label}
          </Link>
        );
      }
      const external = /^https?:/.test(href);
      return (
        <a
          key={index}
          href={href}
          className={linkClass}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {label}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-medium text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="px-1 py-0.5 text-[0.9em] bg-white/10 text-white">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
};

const Block = ({ block }: { block: LegalBlock }) =>
  typeof block === 'string' ? (
    <p>{renderInline(block)}</p>
  ) : (
    <ul className="flex flex-col gap-2 pl-5 list-disc marker:text-a3-orange">
      {block.list.map((item, index) => (
        <li key={index}>{renderInline(item)}</li>
      ))}
    </ul>
  );

/** Privacy Policy / Terms of Service page, in the current UI language. */
const LegalDocument = ({ kind }: { kind: LegalDocumentKind }) => {
  const { t, i18n } = useTranslation();
  const language = isLanguage(i18n.language) ? i18n.language : Language.EN;
  const content = CONTENT[kind][language];

  return (
    <ContentPage
      title={<Localize translationKey={TITLE_KEY[kind]} />}
      subtitle={`${t('pages:legal:lastUpdated')}: ${dayjs(LEGAL.updatedAt).format('DD.MM.YYYY')}`}
      nav={content.sections.map((section) => ({ id: section.id, label: section.title }))}
      navTitle={<Localize translationKey="widgets:contentPage:sections" />}
      className="flex flex-col gap-4"
    >
      <Paper padding="lg" className="flex flex-col gap-3 leading-relaxed text-white/85">
        {content.intro.map((paragraph, index) => (
          <p key={index}>{renderInline(paragraph)}</p>
        ))}
      </Paper>

      {content.sections.map((section, index) => (
        <Paper
          as="section"
          key={section.id}
          id={section.id}
          padding="lg"
          aria-labelledby={`${section.id}-title`}
          className={`${CONTENT_SECTION_CLASS} flex flex-col gap-3 leading-relaxed text-white/85`}
        >
          <h2
            id={`${section.id}-title`}
            className="text-lg desktop:text-xl font-medium uppercase tracking-wide text-white"
          >
            <span className="text-a3-orange mr-2 tabular-nums">{index + 1}.</span>
            {section.title}
          </h2>
          {section.body.map((block, blockIndex) => (
            <Block key={blockIndex} block={block} />
          ))}
        </Paper>
      ))}
    </ContentPage>
  );
};

export { LegalDocument };
