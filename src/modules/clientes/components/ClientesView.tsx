import React, { useState } from 'react';
import { 
  Search, 
  UserPlus, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX,
  Phone
} from 'lucide-react';

interface Cliente {
  id: number;
  nome: string;
  telefone: string;
  limiteCredito: number;
  score: 'excelente' | 'atencao' | 'bloqueado';
  ultimaCompra: string;
}

export const ClientesView: React.FC = () => {
  const [busca, setBusca] = useState('');
  const [clientes, setClientes] = useState<Cliente[]>([
    { id: 1, nome: 'João Silva', telefone: '(11) 98888-7777', limiteCredito: 500.00, score: 'excelente', ultimaCompra: 'Hoje, 14:32' },
    { id: 2, nome: 'Maria Oliveira', telefone: '(11) 97777-6666', limiteCredito: 300.00, score: 'atencao', ultimaCompra: 'Hoje, 11:15' },
    { id: 3, nome: 'Carlos Santos', telefone: '(11) 96666-5555', limiteCredito: 1000.00, score: 'excelente', ultimaCompra: 'Ontem, 17:40' },
    { id: 4, nome: 'Ana Souza', telefone: '(11) 95555-4444', limiteCredito: 150.00, score: 'bloqueado', ultimaCompra: '15/05/2026' },
  ]);

  const [novoNome, setNovoNome] = useState('');
  const [novoTelefone, setNovoTelefone] = useState('');
  const [novoLimite, setNovoLimite] = useState('300');
  const [novoScore, setNovoScore] = useState<'excelente' | 'atencao' | 'bloqueado'>('excelente');
  const [mostrarModal, setMostrarModal] = useState(false);

  const handleCadastrar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoNome || !novoTelefone) return;

    const novoCliente: Cliente = {
      id: Date.now(),
      nome: novoNome,
      telefone: novoTelefone,
      limiteCredito: parseFloat(novoLimite) || 0,
      score: novoScore,
      ultimaCompra: 'Sem compras',
    };

    setClientes([novoCliente, ...clientes]);
    setNovoNome('');
    setNovoTelefone('');
    setNovoLimite('300');
    setNovoScore('excelente');
    setMostrarModal(false);
  };

  const clientesFiltrados = clientes.filter(c => 
    c.nome.toLowerCase().includes(busca.toLowerCase()) || 
    c.telefone.includes(busca)
  );

  const getScoreBadge = (score: Cliente['score']) => {
    switch (score) {
      case 'excelente':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 mr-0.5 text-emerald-500" />
            Excelente
          </span>
        );
      case 'atencao':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-50 text-amber-700 border border-amber-200">
            <ShieldAlert className="w-3.5 h-3.5 mr-0.5 text-amber-500" />
            Atenção
          </span>
        );
      case 'bloqueado':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-50 text-rose-700 border border-rose-200">
            <ShieldX className="w-3.5 h-3.5 mr-0.5 text-rose-500" />
            Bloqueado
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nome ou celular..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Add Button */}
        <button
          onClick={() => setMostrarModal(true)}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm transition-colors shadow-sm shadow-indigo-600/10"
        >
          <UserPlus className="w-4 h-4" />
          <span>Cadastrar Cliente</span>
        </button>
      </div>

      {/* Tabela de Clientes */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] text-slate-400 font-bold uppercase border-b border-slate-100">
                <th className="py-4 px-6">Cliente</th>
                <th className="py-4 px-6">Celular</th>
                <th className="py-4 px-6">Limite de Crédito</th>
                <th className="py-4 px-6">Nível de Confiança</th>
                <th className="py-4 px-6">Última Compra</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
              {clientesFiltrados.length > 0 ? (
                clientesFiltrados.map((cliente) => (
                  <tr key={cliente.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-semibold text-slate-800 text-sm">{cliente.nome}</div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="flex items-center text-slate-500 font-mono">
                        <Phone className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                        {cliente.telefone}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-700">
                      R$ {cliente.limiteCredito.toFixed(2)}
                    </td>
                    <td className="py-4 px-6">{getScoreBadge(cliente.score)}</td>
                    <td className="py-4 px-6 text-slate-400 font-medium">{cliente.ultimaCompra}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    Nenhum cliente cadastrado ou encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Cadastro Simples */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative animate-scale-up">
            <h3 className="text-base font-bold text-slate-800 mb-4">Novo Cliente</h3>
            <form onSubmit={handleCadastrar} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: João da Silva"
                  value={novoNome}
                  onChange={(e) => setNovoNome(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">WhatsApp / Celular</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: (11) 98888-7777"
                  value={novoTelefone}
                  onChange={(e) => setNovoTelefone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Limite (R$)</label>
                  <input
                    type="number"
                    value={novoLimite}
                    onChange={(e) => setNovoLimite(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Confiança</label>
                  <select
                    value={novoScore}
                    onChange={(e) => setNovoScore(e.target.value as Cliente['score'])}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
                  >
                    <option value="excelente">Excelente</option>
                    <option value="atencao">Atenção</option>
                    <option value="bloqueado">Bloquear</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-slate-100 justify-end">
                <button
                  type="button"
                  onClick={() => setMostrarModal(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-xl text-xs transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-xs transition-colors shadow-sm"
                >
                  Confirmar Cadastro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
