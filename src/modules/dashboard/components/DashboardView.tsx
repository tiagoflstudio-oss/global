import React from 'react';
import { useToggleStore } from '../../toggles/store/toggleStore';
import { 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingUp,
  Users,
  Package,
  Sparkles
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const toggles = useToggleStore((state) => state.toggles);

  // Atividades baseadas nas abas ativas
  const todasAtividades = [
    {
      id: 1,
      titulo: 'Nova proposta enviada para Acme Corp',
      categoria: 'CRM',
      tempo: 'há 12 min',
      corBadge: 'bg-indigo-50 text-indigo-700 border-indigo-100',
      modulo: 'crm'
    },
    {
      id: 2,
      titulo: 'Pedido #1042 aprovado e faturado',
      categoria: 'Vendas',
      tempo: 'há 1h',
      corBadge: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      modulo: 'pdv'
    },
    {
      id: 3,
      titulo: 'Estoque de Produto A abaixo do mínimo',
      categoria: 'Estoque',
      tempo: 'há 2h',
      corBadge: 'bg-amber-50 text-amber-700 border-amber-100',
      modulo: 'estoque'
    }
  ];

  const atividadesAtivas = todasAtividades.filter(act => toggles[act.modulo as keyof typeof toggles]);

  // Estágios do Pipeline CRM
  const pipelineEstagios = [
    { nome: 'Prospecção', valor: 48, cor: 'bg-indigo-100' },
    { nome: 'Qualificação', valor: 31, cor: 'bg-indigo-200' },
    { nome: 'Proposta', valor: 19, cor: 'bg-indigo-300' },
    { nome: 'Negociação', valor: 12, cor: 'bg-indigo-400' },
    { nome: 'Fechado', valor: 7, cor: 'bg-indigo-600' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-5 rounded-2xl text-white shadow-md relative overflow-hidden flex items-center justify-between">
        <div className="space-y-1 relative z-10">
          <h2 className="text-base font-extrabold flex items-center">
            Bem-vindo ao NexusERP <Sparkles className="w-4 h-4 text-indigo-400 ml-1.5 animate-pulse" />
          </h2>
          <p className="text-[11px] text-slate-300 max-w-xl">
            Sua visão centralizada de faturamento, funil de prospecção e controle operacional. Todos os módulos operam de forma integrada e reativa.
          </p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-6">
          <svg className="w-48 h-48 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0-2-.9-2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
          </svg>
        </div>
      </div>

      {/* Grid de KPIs do Print */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI: Receita Mensal */}
        {toggles.pdv ? (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Receita Mensal
            </span>
            <span className="text-xl font-extrabold text-slate-800">R$84k</span>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> 12% vs mês
            </span>
          </div>
        ) : (
          <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-200 border-dashed flex flex-col justify-center items-center text-center h-[96px]">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Receita</span>
            <span className="text-[9px] text-slate-400 mt-1 font-semibold">Vendas Desativado</span>
          </div>
        )}

        {/* KPI: Leads Ativos */}
        {toggles.crm ? (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Leads Ativos
            </span>
            <span className="text-xl font-extrabold text-slate-800">247</span>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> 8 novos
            </span>
          </div>
        ) : (
          <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-200 border-dashed flex flex-col justify-center items-center text-center h-[96px]">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Leads Ativos</span>
            <span className="text-[9px] text-slate-400 mt-1 font-semibold">CRM Desativado</span>
          </div>
        )}

        {/* KPI: Pedidos Abertos */}
        {toggles.pdv ? (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Pedidos Abertos
            </span>
            <span className="text-xl font-extrabold text-slate-800">38</span>
            <span className="text-[10px] text-rose-600 font-bold flex items-center">
              <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" /> 3 atrasados
            </span>
          </div>
        ) : (
          <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-200 border-dashed flex flex-col justify-center items-center text-center h-[96px]">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Pedidos Abertos</span>
            <span className="text-[9px] text-slate-400 mt-1 font-semibold">Vendas Desativado</span>
          </div>
        )}

        {/* KPI: Nível de Estoque */}
        {toggles.estoque ? (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Nível de Estoque
            </span>
            <span className="text-xl font-extrabold text-slate-800">91%</span>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> Saudável
            </span>
          </div>
        ) : (
          <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-200 border-dashed flex flex-col justify-center items-center text-center h-[96px]">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Estoque</span>
            <span className="text-[9px] text-slate-400 mt-1 font-semibold">Estoque Desativado</span>
          </div>
        )}
      </div>

      {/* Seção Gráfica e Atividades */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pipeline CRM - Gráfico de Funil */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between min-h-[380px]">
          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-5 flex items-center">
              <TrendingUp className="w-4 h-4 text-indigo-600 mr-2" /> Pipeline CRM
            </h3>
            
            {toggles.crm ? (
              <div className="flex items-end justify-between px-4 pt-4 h-[220px]">
                {pipelineEstagios.map((estagio) => {
                  // Calcula a altura máxima proporcional
                  const alturaPercent = (estagio.valor / 48) * 100;
                  return (
                    <div key={estagio.nome} className="flex flex-col items-center flex-1 group">
                      <span className="text-xs font-bold text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity mb-1">
                        {estagio.valor}
                      </span>
                      <div 
                        className={`w-12 ${estagio.cor} rounded-t-lg transition-all duration-500 hover:brightness-95 cursor-pointer flex items-end justify-center pb-2`}
                        style={{ height: `${alturaPercent * 1.5}px` }}
                      >
                        <span className="text-[10px] font-bold text-slate-600 mb-1">
                          {estagio.valor}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 mt-3 rotate-12 sm:rotate-0">
                        {estagio.nome}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[240px] text-slate-400">
                <Users className="w-12 h-12 text-slate-200 mb-2" />
                <p className="text-xs font-bold">Módulo CRM Desligado</p>
                <p className="text-[10px] mt-0.5">Ative-o para carregar o funil de prospecção comercial.</p>
              </div>
            )}
          </div>
          <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase">
            <span>Período: Últimos 30 Dias</span>
            <span>Total de Oportunidades: 117</span>
          </div>
        </div>

        {/* Atividades Recentes */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between min-h-[380px]">
          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-5 flex items-center">
              <Package className="w-4 h-4 text-indigo-600 mr-2" /> Atividade Recente
            </h3>
            
            <div className="space-y-4">
              {atividadesAtivas.length > 0 ? (
                atividadesAtivas.map((act) => (
                  <div key={act.id} className="flex flex-col space-y-1.5 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                    <p className="text-xs font-bold text-slate-700 leading-tight">
                      {act.titulo}
                    </p>
                    <div className="flex items-center space-x-2.5">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-md border ${act.corBadge}`}>
                        {act.categoria}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {act.tempo}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                  <Package className="w-10 h-10 text-slate-200 mb-2" />
                  <p className="text-xs font-bold">Sem atividades</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Ligue os módulos principais para receber notificações.</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="border-t border-slate-100 pt-4 text-center">
            <span className="text-[10px] text-indigo-600 font-bold hover:underline cursor-pointer uppercase tracking-wider">
              Ver Histórico Completo
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

