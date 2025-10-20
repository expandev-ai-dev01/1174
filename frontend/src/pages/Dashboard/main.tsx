/**
 * @page DashboardPage
 * @summary Main dashboard page
 * @domain dashboard
 * @type dashboard-page
 * @category analytics
 */

import { Card } from '@/core/components/Card';

export const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Visão geral do sistema financeiro</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Total em Carteira</p>
            <p className="text-2xl font-bold text-gray-900">R$ 0,00</p>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Vendas do Mês</p>
            <p className="text-2xl font-bold text-gray-900">0</p>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Taxa de Inadimplência</p>
            <p className="text-2xl font-bold text-gray-900">0%</p>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Clientes Ativos</p>
            <p className="text-2xl font-bold text-gray-900">0</p>
          </div>
        </Card>
      </div>

      <Card>
        <div className="text-center py-12">
          <p className="text-gray-600">Bem-vindo ao Sistema Financeiro Expandev</p>
          <p className="text-sm text-gray-500 mt-2">
            As funcionalidades serão implementadas em breve
          </p>
        </div>
      </Card>
    </div>
  );
};

export default DashboardPage;
