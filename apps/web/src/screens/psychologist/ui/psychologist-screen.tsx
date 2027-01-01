'use client';

import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AskQuestion, usePostQuestion } from '@/features/ask-question';
import { SiteFooter } from '@/widgets/site-footer';
import { NAV_KEY, SiteHeader } from '@/widgets/site-header';
import {
  MAIN_CONTENT_ID,
  PSYCHOLOGIST_CONTACT,
  PSYCHOLOGIST_SESSION_DATE,
  TURNSTILE_SITE_KEY,
} from '@/shared/config';
import { useLocale } from '@/shared/i18n';
import { formatDayMonth } from '@/shared/lib';
import {
  PageHeading,
  Panel,
  Section,
  SectionHeading,
  TEXT_LINK_UNDERLINE,
  TextLink,
} from '@/shared/ui';
import { PopularQuestions } from './popular-questions';
import { QuestionCounter } from './question-counter';

export const PsychologistScreen = (): ReactNode => {
  const { t } = useTranslation('question');
  const locale = useLocale();
  const postQuestion = usePostQuestion();

  return (
    <div className="flex min-h-screen flex-col">
      <title>{t('meta.title')}</title>
      <SiteHeader activeItem={NAV_KEY.PSYCHOLOGIST} />
      <main id={MAIN_CONTENT_ID} className="flex-1">
        <Section>
          <PageHeading
            eyebrow={t('eyebrow')}
            title={t('title')}
            lead={t('lead', { date: formatDayMonth(PSYCHOLOGIST_SESSION_DATE, locale) })}
          />
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-6">
              <PopularQuestions />
              <QuestionCounter />
            </div>
            <div className="flex flex-col gap-6">
              <h2 className="m-0 text-heading-lg font-extrabold tracking-heading">
                {t('next.title')}
              </h2>
              <AskQuestion onSubmit={postQuestion} siteKey={TURNSTILE_SITE_KEY} />
              <p className="m-0 text-body font-semibold">{t('next.date')}</p>
            </div>
          </div>
        </Section>
        <Section>
          <SectionHeading title={t('about.title')} />
          <Panel className="flex flex-col items-start gap-3">
            <h3 className="m-0 text-heading-lg font-extrabold tracking-heading">
              {t('about.name')}
            </h3>
            <TextLink href={PSYCHOLOGIST_CONTACT.TELEGRAM} isExternal>
              {t('about.telegram', { handle: PSYCHOLOGIST_CONTACT.HANDLE })}
            </TextLink>
            <p className="m-0 max-w-intro text-body">{t('about.text')}</p>
            <TextLink
              href={PSYCHOLOGIST_CONTACT.SITE}
              isExternal
              underline={TEXT_LINK_UNDERLINE.ALWAYS}
            >
              {t('about.site')}
            </TextLink>
          </Panel>
        </Section>
      </main>
      <SiteFooter />
    </div>
  );
};
