import { useTranslations } from 'next-intl';

export default function ClientsPage() {
  const t = useTranslations('pages.clients');

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">{t('title')}</h1>
      <div className="rounded-lg bg-white p-6 shadow">
        <p className="text-gray-700">{t('description')}</p>
        <div className="mt-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Client Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Containers
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    ABC Logistics
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    contact@abclogistics.com
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    8
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
