import React from 'react';
import { 
  useToggleStore, 
  type ModuleToggles 
} from '../store/toggleStore';
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  ShoppingBag, 
  Sliders,
  CheckCircle2,
  XCircle,
  Package,
  Briefcase,
  UserCheck,
  Truck,
  Sparkles
} from 'lucide-react';

export const DisjuntoresPanel: React.FC = () => {
  const { toggles, toggleModule } = useToggleStore();

  const moduleDefinitions = [
    {
      id: 'dashboard' as keyof ModuleToggles,
      title: '🎛️ Painel Central (Core Dashboard)',
      description: 'Painel unificado com indicadores gerais de faturamento, vendas recentes e alertas críticos do dia.',
      icon: LayoutDashboard,
      color: 'indigo',
    },
    {
      id: 'crm' as keyof ModuleToggles,
      title: '👥 Gestão de Relacionamento (CRM)',
      description: 'Cadastro inteligente de clientes com histórico de compras, busca rápida e score de pontualidade.',
      icon: Users,
      color: 'sky',
    },
    {
      id: 'pdv' as keyof ModuleToggles,
      title: '🛒 Vendas / Ponto de Venda (PDV)',
      description: 'Lançamento ágil de pedidos de venda com baixa de estoque integrada e catálogo de produtos.',
      icon: ShoppingBag,
      color: 'emerald',
    },
    {
      id: 'estoque' as keyof ModuleToggles,
      title: '📦 Controle de Estoque Avançado',
      description: 'Monitoramento detalhado de níveis de estoque, registro manual de entradas/saídas e alertas de criticidade.',
      icon: Package,
      color: 'violet',
    },
    {
      id: 'fiado' as keyof ModuleToggles,
      title: '💰 Controle Financeiro & Fiado',
      description: 'Monitoramento de contas, saldos pendentes com réguas de cobrança amigáveis prontas para WhatsApp.',
      icon: DollarSign,
      color: 'amber',
    },
    {
      id: 'projetos' as keyof ModuleToggles,
      title: '💼 Gestão de Projetos & Tarefas',
      description: 'Quadro Kanban interativo para organização e acompanhamento de tarefas da equipe por prioridade.',
      icon: Briefcase,
      color: 'teal',
    },
    {
      id: 'rh' as keyof ModuleToggles,
      title: '👥 Recursos Humanos & Ponto',
      description: 'Controle de colaboradores, cargos, simulação de folha de pagamento e registro de ponto eletrônico.',
      icon: UserCheck,
      color: 'rose',
    },
    {
      id: 'compras' as keyof ModuleToggles,
      title: '🚚 Gestão de Compras & Insumos',
      description: 'Lançamento de ordens de compras, controle de fornecedores e solicitações automáticas de reposição.',
      icon: Truck,
      color: 'blue',
    },
    {
      id: 'gemini' as keyof ModuleToggles,
      title: '✨ Inteligência Artificial Gemini',
      description: 'Painel cognitivo simulador de IA para geração de relatórios de faturamento e insights de estoque.',
      icon: Sparkles,
      color: 'pink',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Sliders className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-bold tracking-tight">Painel de Configurações & Disjuntores</h2>
          </div>
          <p className="text-sm text-slate-300">
            Ative ou desative ferramentas inteiras instantaneamente. O ecossistema se adaptará na hora.
          </p>
        </div>
        <div className="hidden sm:block bg-slate-800 px-4 py-2 rounded-xl border border-slate-700">
          <span className="text-[10px] text-slate-400 block uppercase font-bold">Arquitetura</span>
          <span className="text-xs font-semibold text-emerald-400">100% Plug-and-Play</span>
        </div>
      </div>

      {/* Grid de Disjuntores */}
      <div className="grid md:grid-cols-2 gap-4">
        {moduleDefinitions.map((mod) => {
          const isActive = toggles[mod.id];
          const Icon = mod.icon;

          return (
            <div 
              key={mod.id}
              className={`p-5 bg-white border rounded-2xl shadow-sm transition-all duration-300 flex flex-col justify-between h-[195px] ${
                isActive 
                  ? 'border-indigo-100 hover:border-indigo-200 ring-1 ring-indigo-50/50 hover:shadow-md' 
                  : 'border-slate-200 opacity-70 bg-slate-50/30'
              }`}
            >
              <div className="space-y-2">
                {/* Header Card */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className={`p-2 rounded-xl ${
                      isActive 
                        ? 'bg-indigo-50 text-indigo-600' 
                        : 'bg-slate-100 text-slate-400'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-slate-800 text-xs">
                      {mod.title}
                    </h3>
                  </div>

                  {/* Status Badge */}
                  <span className={`flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase transition-colors ${
                    isActive 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}>
                    {isActive ? (
                      <>
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 mr-0.5" />
                        Ativo
                      </>
                    ) : (
                      <>
                        <XCircle className="w-2.5 h-2.5 text-rose-500 mr-0.5" />
                        Inativo
                      </>
                    )}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                  {mod.description}
                </p>
              </div>

              {/* Action Switch */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  {isActive ? 'Clique para desativar' : 'Clique para ativar'}
                </span>
                <button
                  onClick={() => toggleModule(mod.id)}
                  className={`w-10 h-6 rounded-full p-0.5 transition-all duration-300 ease-in-out shadow-inner relative flex items-center ${
                    isActive ? 'bg-indigo-600 justify-end' : 'bg-slate-200 justify-start'
                  }`}
                  aria-label={`Alternar ${mod.title}`}
                >
                  <div className="bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-300" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Warning Alert */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start space-x-3 text-amber-800">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mt-0.5 text-amber-600 flex-shrink-0">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.25v2.75a.75.75 0 001.5 0v-3.75A.75.75 0 009 9z" clipRule="evenodd" />
        </svg>
        <div className="text-xs space-y-1">
          <p className="font-semibold">Demonstração Comercial</p>
          <p className="text-amber-700 leading-relaxed">
            Ao desligar qualquer disjuntor acima, o módulo correspondente sumirá **instantaneamente** do menu de navegação e as métricas do painel central se ajustarão na hora. Ideal para mostrar a flexibilidade comercial do ERP modular para seus clientes.
          </p>
        </div>
      </div>
    </div>
  );
};

