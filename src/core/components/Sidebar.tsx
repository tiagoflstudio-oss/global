import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  ShoppingBag, 
  Package,
  Briefcase,
  UserCheck,
  Truck,
  Sparkles,
  Settings
} from 'lucide-react';
import { useToggleStore } from '../../modules/toggles/store/toggleStore';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  const toggles = useToggleStore((state) => state.toggles);

  const navigationGroups = [
    {
      title: 'PRINCIPAL',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: LayoutDashboard,
          show: toggles.dashboard,
        },
        {
          id: 'crm',
          label: 'CRM',
          icon: Users,
          show: toggles.crm,
          badge: 12,
        },
        {
          id: 'pdv',
          label: 'Vendas',
          icon: ShoppingBag,
          show: toggles.pdv,
        },
        {
          id: 'estoque',
          label: 'Estoque',
          icon: Package,
          show: toggles.estoque,
        },
      ],
    },
    {
      title: 'GESTÃO',
      items: [
        {
          id: 'fiado',
          label: 'Financeiro',
          icon: DollarSign,
          show: toggles.fiado,
        },
        {
          id: 'projetos',
          label: 'Projetos',
          icon: Briefcase,
          show: toggles.projetos,
        },
        {
          id: 'rh',
          label: 'RH',
          icon: UserCheck,
          show: toggles.rh,
        },
        {
          id: 'compras',
          label: 'Compras',
          icon: Truck,
          show: toggles.compras,
        },
      ],
    },
    {
      title: 'SISTEMA',
      items: [
        {
          id: 'gemini',
          label: 'IA Gemini',
          icon: Sparkles,
          show: toggles.gemini,
        },
        {
          id: 'config',
          label: 'Config',
          icon: Settings,
          show: true,
        },
      ],
    },
  ];

  return (
    <aside className="w-60 bg-[#1e1e2d] text-slate-300 flex flex-col h-screen sticky top-0 border-r border-slate-800 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center space-x-3 bg-gradient-to-r from-slate-900 to-[#1e1e2d]">
        <div className="bg-indigo-600/10 p-2 rounded-xl text-indigo-400 border border-indigo-500/20">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <div>
          <h1 className="text-sm font-black text-white tracking-wide leading-none">NexusERP</h1>
          <span className="text-[10px] text-indigo-400 font-semibold tracking-wider block mt-1">
            v1.0 - workspace
          </span>
        </div>
      </div>

      {/* Navigation Links agrupados */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 custom-scrollbar">
        {navigationGroups.map((group) => {
          // Verifica se o grupo tem pelo menos um item visível
          const hasVisibleItems = group.items.some(item => item.show);
          if (!hasVisibleItems) return null;

          return (
            <div key={group.title} className="space-y-1">
              <span className="block px-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                {group.title}
              </span>
              
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  if (!item.show) return null;
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentTab(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? 'bg-indigo-600/15 text-white border-l-2 border-indigo-500 font-bold'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                        <span>{item.label}</span>
                      </div>
                      
                      {item.badge !== undefined && (
                        <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-full text-[9px] font-bold">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Status Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/20">
        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1.5 font-bold uppercase">
          <span>Modulos Ativos</span>
          <span className="font-semibold text-indigo-400">
            {Object.values(toggles).filter(Boolean).length} / 9
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
          <div
            className="bg-indigo-500 h-1 rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${(Object.values(toggles).filter(Boolean).length / 9) * 100}%`,
            }}
          />
        </div>
      </div>
    </aside>
  );
};

