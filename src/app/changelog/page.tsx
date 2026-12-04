'use client';

import dayjs from 'dayjs';
import Link from 'next/link';
import { Trans, useTranslation } from 'react-i18next';

import { Post, type PostTag } from '@/entities/post/ui';
import { Paper } from '@/shared/ui/atoms/paper';
import { Localize } from '@/shared/ui/quarks/localize/ui';
import { ContentPage, CONTENT_SECTION_CLASS } from '@/widgets/content-page';

const ISSUES_URL = 'https://github.com/AgentosUA/apmo-web/issues';

const T = 'pages:changelog:entries';

const RICH_COMPONENTS = {
  b: <b />,
  issues: <Link href={ISSUES_URL} target="_blank" rel="noopener noreferrer" />,
};

/** Translated text that may contain <b> and <issues> tags. */
const Rich = ({ i18nKey }: { i18nKey: string }) => (
  <Trans i18nKey={i18nKey} components={RICH_COMPONENTS} />
);

/** Renders a translated string array as a bullet list. */
const ChangeList = ({ i18nKey }: { i18nKey: string }) => {
  const { t } = useTranslation();
  const items = t(i18nKey, { returnObjects: true });

  if (!Array.isArray(items)) return null;

  return (
    <ul>
      {items.map((_, index) => (
        <li key={index}>
          <Rich i18nKey={`${i18nKey}:${index}`} />
        </li>
      ))}
    </ul>
  );
};

const ReportBugs = () => (
  <p>
    <Rich i18nKey={`${T}:reportBugs`} />
  </p>
);

const YouTube = ({ videoId, title }: { videoId: string; title: string }) => (
  <div className="aspect-video w-full">
    <iframe
      className="h-full w-full"
      src={`https://www.youtube.com/embed/${videoId}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      loading="lazy"
    />
  </div>
);

type Entry = {
  id: string;
  version?: string;
  /** Translation key of the entry title. */
  titleKey: string;
  date: string;
  tag: PostTag;
  imageUrl?: string;
  media?: React.ReactNode;
  content?: React.ReactNode;
};

/** Newest first. Dates are ISO (YYYY-MM-DD). Texts live in `pages.changelog.entries` locales. */
const ENTRIES: Entry[] = [
  {
    id: 'v2-0-0',
    version: '2.0.0',
    titleKey: `${T}:v2_0_0:title`,
    date: '2026-11-30',
    tag: 'release',
    media: <YouTube videoId="Hy_luzFnESk" title="APMO 2.0.0" />,
    content: (
      <>
        <p>
          <Rich i18nKey={`${T}:listOfChanges`} />
        </p>
        <ChangeList i18nKey={`${T}:v2_0_0:items`} />
        <ReportBugs />
      </>
    ),
  },
  {
    id: 'v1-0-0-rc1',
    version: '1.0.0-RC1',
    titleKey: `${T}:v1_0_0_rc1:title`,
    date: '2024-09-05',
    tag: 'release',
    media: <YouTube videoId="rR1S-dNhvOo" title="APMO 1.0.0-RC1" />,
  },
  {
    id: 'update-2024-06-20',
    titleKey: `${T}:update_2024_06_20:title`,
    date: '2024-06-20',
    tag: 'update',
    imageUrl: '/preview.jpg',
    content: (
      <>
        <p>
          <Rich i18nKey={`${T}:listOfChanges`} />
        </p>
        <ChangeList i18nKey={`${T}:update_2024_06_20:items`} />
        <ReportBugs />
      </>
    ),
  },
  {
    id: 'beta-2024-05-11',
    titleKey: `${T}:beta_2024_05_11:title`,
    date: '2024-05-11',
    tag: 'beta',
    imageUrl: '/preview.jpg',
    content: (
      <>
        <p>
          <Rich i18nKey={`${T}:beta_2024_05_11:welcome`} />
        </p>
        <p>
          <Rich i18nKey={`${T}:beta_2024_05_11:intro`} />
        </p>
        <p>
          <Rich i18nKey={`${T}:beta_2024_05_11:featuresIntro`} />
        </p>
        <ChangeList i18nKey={`${T}:beta_2024_05_11:items`} />
        <ReportBugs />
      </>
    ),
  },
];

const ChangelogPage = () => {
  const { t } = useTranslation();

  const nav = ENTRIES.map((entry) => ({
    id: entry.id,
    label: entry.version ? `v${entry.version}` : dayjs(entry.date).format('DD.MM.YYYY'),
    hint: t(entry.titleKey),
  }));

  return (
    <ContentPage
      title={<Localize translationKey="pages:changelog:title" />}
      subtitle={<Localize translationKey="pages:changelog:subtitle" />}
      titleAside={
        <Paper padding="none" className="px-3 py-1.5 text-sm text-white/70">
          <Localize translationKey="pages:changelog:currentVersion" />:{' '}
          <span className="text-a3-orange font-medium tabular-nums">
            v{process.env.APP_VERSION}
          </span>
        </Paper>
      }
      nav={nav}
      navTitle={<Localize translationKey="pages:changelog:versions" />}
    >
      <ol className="relative flex flex-col gap-10 before:absolute before:left-[7px] before:top-3 before:bottom-0 before:w-px before:bg-linear-to-b before:from-a3-orange/70 before:via-white/20 before:to-transparent">
        {ENTRIES.map(({ content, titleKey, ...entry }, index) => (
          <Post
            key={entry.id}
            {...entry}
            title={t(titleKey)}
            isLatest={index === 0}
            sectionClassName={CONTENT_SECTION_CLASS}
          >
            {content}
          </Post>
        ))}
      </ol>
    </ContentPage>
  );
};

export default ChangelogPage;
