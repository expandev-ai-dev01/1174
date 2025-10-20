/**
 * @page HomePage
 * @summary Landing page
 * @domain core
 * @type landing-page
 * @category public
 */

import { Link } from 'react-router-dom';
import { Button } from '@/core/components/Button';

export const HomePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="text-center px-4">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Sistema Financeiro Expandev</h1>
        <p className="text-xl text-gray-600 mb-8">Gestão completa de CP e CDC</p>
        <div className="flex gap-4 justify-center">
          <Link to="/auth/login">
            <Button size="large">Acessar Sistema</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
