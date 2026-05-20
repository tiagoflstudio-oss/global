import React, { useState } from 'react';
import { 
  Plus, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle,
  Briefcase
} from 'lucide-react';

interface Tarefa {
  id: number;
  titulo: string;
  prioridade: 'Baixa' | 'Média' | 'Alta';
  responsavel: string;
  coluna: 'fazer' | 'progresso' | 'concluido';
}

export const ProjetosView: React.FC = () => {
  const [tarefas, setTarefas] = useState<Tarefa[]>([
    { id: 1, titulo: 'Ajustar RLS do Supabase para multi-tenant', prioridade: 'Alta', responsavel: 'Tiago', coluna: 'fazer' },
    { id: 2, titulo: 'Criar pitch comercial do ERP para investidores', prioridade: 'Média', responsavel: 'João', coluna: 'progresso' },
    { id: 3, titulo: 'Configurar régua de notificações automáticas', prioridade: 'Alta', responsavel: 'Tiago', coluna: 'progresso' },
    { id: 4, titulo: 'Prototipagem dos disjuntores reativos', prioridade: 'Baixa', responsavel: 'Alice', coluna: 'concluido' },
  ]);

  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaPrioridade, setNovaPrioridade] = useState<'Baixa' | 'Média' | 'Alta'>('Média');
  const [novoResponsavel, setNovoResponsavel] = useState('Tiago');

  const moverTarefa = (id: number, direcao: 'avancar' | 'voltar') => {
    setTarefas(prev => prev.map(t => {
      if (t.id === id) {
        let novaColuna = t.coluna;
        if (direcao === 'avancar') {
          if (t.coluna === 'fazer') novaColuna = 'progresso';
          else if (t.coluna === 'progresso') novaColuna = 'concluido';
        } else {
          if (t.coluna === 'concluido') novaColuna = 'progresso';
          else if (t.coluna === 'progresso') novaColuna = 'fazer';
        }
        return { ...t, coluna: novaColuna };
      }
      return t;
    }));
  };

  const adicionarTarefa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoTitulo.trim()) return;

    setTarefas(prev => [
      ...prev,
      {
        id: Date.now(),
        titulo: novoTitulo,
        prioridade: novaPrioridade,
        responsavel: novoResponsavel,
        coluna: 'fazer'
      }
    ]);
    setNovoTitulo('');
  };

  const renderColuna = (titulo: string, tipo: 'fazer' | 'progresso' | 'concluido', corBorda: string) => {
    const filtradas = tarefas.filter(t => t.coluna === tipo);

    return (
      <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between min-h-[420px] shadow-sm">
        <div className="space-y-4">
          <div className={`pb-2 border-b-2 ${corBorda} flex items-center justify-between`}>
            <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider">{titulo}</h4>
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
              {filtradas.length}
            </span>
          </div>

          <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
            {filtradas.map(t => (
              <div 
                key={t.id} 
                className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2 transition-all hover:border-indigo-200"
              >
                <div className="flex justify-between items-start">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                    t.prioridade === 'Alta' 
                      ? 'bg-rose-50 text-rose-700 border border-rose-100' 
                      : t.prioridade === 'Média'
                      ? 'bg-amber-50 text-amber-700 border border-amber-100'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                  }`}>
                    {t.prioridade}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">Resp: {t.responsavel}</span>
                </div>
                
                <p className="text-xs font-bold text-slate-700 leading-tight">
                  {t.titulo}
                </p>

                <div className="flex items-center justify-end space-x-1.5 pt-1.5 border-t border-slate-200/50">
                  {tipo !== 'fazer' && (
                    <button 
                      onClick={() => moverTarefa(t.id, 'voltar')}
                      className="p-1 hover:bg-slate-200 rounded-md text-slate-400 hover:text-slate-600"
                      title="Mover para coluna anterior"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {tipo !== 'concluido' && (
                    <button 
                      onClick={() => moverTarefa(t.id, 'avancar')}
                      className="p-1 hover:bg-slate-200 rounded-md text-slate-400 hover:text-slate-600"
                      title="Avançar coluna"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {tipo === 'concluido' && (
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Formulário de inserção rápida */}
      <form onSubmit={adicionarTarefa} className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 space-y-1">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <Briefcase className="w-4 h-4 text-indigo-600 mr-2" /> Nova Tarefa de Projeto
          </h3>
          <input 
            type="text" 
            required
            placeholder="Ex: Definir estrutura da API de compras..."
            value={novoTitulo}
            onChange={(e) => setNovoTitulo(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-slate-700"
          />
        </div>

        <div className="flex items-center gap-3">
          <div>
            <select 
              value={novaPrioridade}
              onChange={(e) => setNovaPrioridade(e.target.value as any)}
              className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-slate-700"
            >
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>
          </div>

          <div>
            <select 
              value={novoResponsavel}
              onChange={(e) => setNovoResponsavel(e.target.value)}
              className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-slate-700"
            >
              <option value="Tiago">Tiago</option>
              <option value="João">João</option>
              <option value="Alice">Alice</option>
            </select>
          </div>

          <button
            type="submit"
            className="flex items-center space-x-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Adicionar</span>
          </button>
        </div>
      </form>

      {/* Grid Kanban */}
      <div className="flex flex-col lg:flex-row gap-6">
        {renderColuna('A Fazer', 'fazer', 'border-indigo-500')}
        {renderColuna('Em Progresso', 'progresso', 'border-amber-500')}
        {renderColuna('Concluído', 'concluido', 'border-emerald-500')}
      </div>
    </div>
  );
};
