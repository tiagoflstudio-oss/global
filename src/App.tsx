import React, { useState, useEffect } from 'react';
import { Sidebar } from './core/components/Sidebar';
import { DashboardView } from './modules/dashboard/components/DashboardView';
import { ClientesView } from './modules/clientes/components/ClientesView';
import { FiadoView } from './modules/financeiro/components/FiadoView';
import { PdvView } from './modules/pdv/components/PdvView';
import { EstoqueView } from './modules/estoque/components/EstoqueView';
import { ProjetosView } from './modules/projetos/components/ProjetosView';
import { RhView } from './modules/rh/components/RhView';
import { ComprasView } from './modules/compras/components/ComprasView';
import { GeminiView } from './modules/gemini/components/GeminiView';
import { DisjuntoresPanel } from './modules/toggles/components/DisjuntoresPanel';
import { ModuleGuard, ModuleDisabledFallback } from './modules/toggles/components/ModuleGuard';
import { useToggleStore } from './modules/toggles/store/toggleStore';
import { Bell, Search } from 'lucide-react';

const App: React.FC = () => {
  const toggles = useToggleStore((state) => state.toggles);
  const [currentTab, setCurrentTab] = useState('dashboard');

  // Ajusta a aba padrão se o Dashboard for desativado
  useEffect(() => {
    if (!toggles.dashboard && currentTab === 'dashboard') {
      setCurrentTab('config');
    }
  }, [toggles.dashboard, currentTab]);

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return (
          <ModuleGuard module="dashboard" fallback={<ModuleDisabledFallback moduleName="Painel Central" />}>
            <DashboardView />
          </ModuleGuard>
        );
      case 'crm':
        return (
          <ModuleGuard module="crm" fallback={<ModuleDisabledFallback moduleName="CRM" />}>
            <ClientesView />
          </ModuleGuard>
        );
      case 'pdv':
        return (
          <ModuleGuard module="pdv" fallback={<ModuleDisabledFallback moduleName="PDV & Vendas" />}>
            <PdvView />
          </ModuleGuard>
        );
      case 'estoque':
        return (
          <ModuleGuard module="estoque" fallback={<ModuleDisabledFallback moduleName="Controle de Estoque" />}>
            <EstoqueView />
          </ModuleGuard>
        );
      case 'fiado':
        return (
          <ModuleGuard module="fiado" fallback={<ModuleDisabledFallback moduleName="Financeiro & Fiado" />}>
            <FiadoView />
          </ModuleGuard>
        );
      case 'projetos':
        return (
          <ModuleGuard module="projetos" fallback={<ModuleDisabledFallback moduleName="Gestão de Projetos" />}>
            <ProjetosView />
          </ModuleGuard>
        );
      case 'rh':
        return (
          <ModuleGuard module="rh" fallback={<ModuleDisabledFallback moduleName="Recursos Humanos" />}>
            <RhView />
          </ModuleGuard>
        );
      case 'compras':
        return (
          <ModuleGuard module="compras" fallback={<ModuleDisabledFallback moduleName="Gestão de Compras" />}>
            <ComprasView />
          </ModuleGuard>
        );
      case 'gemini':
        return (
          <ModuleGuard module="gemini" fallback={<ModuleDisabledFallback moduleName="IA Gemini" />}>
            <GeminiView />
          </ModuleGuard>
        );
      case 'config':
      default:
        return <DisjuntoresPanel />;
    }
  };

  const getBreadcrumb = () => {
    switch (currentTab) {
      case 'dashboard':
        return 'Dashboard';
      case 'crm':
        return 'CRM';
      case 'pdv':
        return 'Vendas';
      case 'estoque':
        return 'Estoque';
      case 'fiado':
        return 'Financeiro';
      case 'projetos':
        return 'Projetos';
      case 'rh':
        return 'RH';
      case 'compras':
        return 'Compras';
      case 'gemini':
        return 'IA Gemini';
      case 'config':
      default:
        return 'Config';
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans antialiased text-slate-600">
      {/* Sidebar de Navegação */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Área de Conteúdo Principal */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        {/* Top Header do Print */}
        <header className="bg-white border-b border-slate-200 px-8 py-4.5 flex items-center justify-between sticky top-0 z-10 shadow-sm shadow-slate-100/40">
          <div>
            <h2 className="text-base font-extrabold text-slate-800 tracking-tight leading-none">
              {getBreadcrumb()}
            </h2>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Notificações com Badge 3 */}
            <button className="relative p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all text-slate-500 hover:text-slate-700 shadow-sm">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1.5 -right-1.5 bg-[#eaebee] text-slate-700 px-1.5 py-0.5 rounded-full text-[9px] font-black border border-slate-200 leading-none">
                3
              </span>
            </button>

            {/* Busca */}
            <button className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all text-slate-500 hover:text-slate-700 shadow-sm">
              <Search className="w-4 h-4" />
            </button>

            {/* Iniciais JD */}
            <div className="w-8 h-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-[11px] flex items-center justify-center cursor-pointer shadow-md shadow-indigo-600/10 transition-colors">
              JD
            </div>
          </div>
        </header>

        {/* Conteúdo Dinâmico */}
        <div className="flex-1 p-8 max-w-7xl w-full mx-auto animate-fade-in">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;

