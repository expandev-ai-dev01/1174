/**
 * @page NotFoundPage
 * @summary 404 error page
 * @domain core
 * @type error-page
 * @category error
 */

import { Link } from 'react-router-dom';
import { Button } from '@/core/components/Button';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Página não encontrada</p>
        <Link to="/">
          <Button>Voltar para o início</Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
