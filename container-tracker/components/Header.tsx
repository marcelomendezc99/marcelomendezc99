'use client';

import { useTranslations } from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const t = useTranslations('common');

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex items-center">
        <h2 className="text-lg font-semibold text-gray-900">{t('appName')}</h2>
      </div>
      <div className="flex items-center space-x-4">
        <LanguageSwitcher />
      </div>
    </header>
  );
}
