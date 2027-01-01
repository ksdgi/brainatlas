'use client';

import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { formatOrdinal } from '@/shared/lib';

const POPULAR_QUESTIONS = ['first', 'second', 'third'] as const;

export const PopularQuestions = (): ReactNode => {
  const { t } = useTranslation('question');

  return (
    <div className="flex flex-col gap-6">
      <h2 className="m-0 text-heading-lg font-extrabold tracking-heading">{t('popular.title')}</h2>
      <ol className="m-0 flex list-none flex-col p-0">
        {POPULAR_QUESTIONS.map((question, index) => (
          <li key={question} className="flex gap-5 border-t border-line py-6 text-body">
            <span aria-hidden="true" className="w-7 flex-none text-small font-bold text-muted">
              {formatOrdinal(index)}
            </span>
            {t(`popular.${question}`)}
          </li>
        ))}
      </ol>
    </div>
  );
};
