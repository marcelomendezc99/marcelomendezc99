'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Link } from '@/i18n/routing';
import {
  HomeIcon,
  CubeIcon,
  UsersIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'dashboard', href: '/', icon: HomeIcon },
  { name: 'containers', href: '/containers', icon: CubeIcon },
  { name: 'clients', href: '/clients', icon: UsersIcon },
  { name: 'settings', href: '/settings', icon: Cog6ToothIcon },
];

export default function Sidebar() {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const pathname = usePathname();

  return (
    <div className="flex w-64 flex-col bg-gray-900">
      <div className="flex h-16 items-center justify-center border-b border-gray-800">
        <h1 className="text-xl font-bold text-white">{tCommon('appName')}</h1>
      </div>
      <nav className="flex-1 space-y-1 px-2 py-4">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href || pathname?.endsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center rounded-md px-2 py-2 text-sm font-medium ${
                isActive
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <item.icon
                className={`mr-3 h-6 w-6 flex-shrink-0 ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 group-hover:text-gray-300'
                }`}
                aria-hidden="true"
              />
              {t(item.name)}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
