import { useTranslations } from 'next-intl';

export default function DashboardPage() {
  const t = useTranslations('pages.dashboard');

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">{t('title')}</h1>
      <div className="rounded-lg bg-white p-6 shadow">
        <p className="text-lg text-gray-700">{t('welcome')}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-lg font-semibold text-gray-900">
            Total Containers
          </h3>
          <p className="mt-2 text-3xl font-bold text-blue-600">24</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-lg font-semibold text-gray-900">
            Active Clients
          </h3>
          <p className="mt-2 text-3xl font-bold text-green-600">12</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-lg font-semibold text-gray-900">In Transit</h3>
          <p className="mt-2 text-3xl font-bold text-orange-600">8</p>
        </div>
      </div>
    </div>
  );
}
