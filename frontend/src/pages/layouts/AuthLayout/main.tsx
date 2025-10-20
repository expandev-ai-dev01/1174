/**
 * @layout AuthLayout
 * @summary Layout for authentication pages
 * @domain core
 * @type layout-component
 * @category layout
 */

import { Outlet } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Sistema Financeiro</h1>
          <p className="text-gray-600 mt-2">Expandev</p>
        </div>
        <Outlet />
      </div>
    </div>
  );
};
