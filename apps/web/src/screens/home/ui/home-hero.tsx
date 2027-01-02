'use client';

import '../config/home-translations';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { localePath, ROUTE, SECTION_ID, toSectionAnchor } from '@/shared/config';
import { useLocale } from '@/shared/i18n';
import { BUTTON_VARIANT, ButtonLink, PageHeading } from '@/shared/ui';
import { AtlasEmbed } from './atlas-embed';

export const HomeHero = (): ReactNode => {
  const { t } = useTranslation('home');
  const locale = useLocale();

  return (
    <section className="grid items-center gap-10 px-5 pt-10 pb-6 md:px-12 md:pt-18 md:pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <title>{t('meta.title')}</title>
      <div className="flex flex-col gap-8">
        <PageHeading eyebrow={t('hero.eyebrow')} title={t('hero.title')} lead={t('hero.lead')} />
        <div className="flex animate-rise-in flex-wrap items-center gap-x-6 gap-y-3 motion-reduce:animate-none">
          <ButtonLink href={toSectionAnchor(SECTION_ID.COURSE)}>{t('hero.start')}</ButtonLink>
          <ButtonLink href={localePath(ROUTE.WORKBOOK, locale)} variant={BUTTON_VARIANT.GHOST}>
            {t('hero.openBook')}
          </ButtonLink>
        </div>
        <div className="flex animate-rise-in flex-col items-start gap-1 motion-reduce:animate-none">
          <p className="m-0 text-title-sm font-extrabold tracking-title">
            {t('hero.partnerLabel')}
          </p>
          <a
            href={localePath(ROUTE.PSYCHOLOGIST, locale)}
            className="inline-flex min-h-11 items-center text-heading font-bold text-ink no-underline hover:text-muted"
          >
            {t('hero.partnerName')}
          </a>
        </div>
      </div>
      <AtlasEmbed />
    </section>
  );
};
