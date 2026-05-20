import React, { useState } from 'react';
import { 
  Plus, 
  CheckCircle,
  AlertTriangle,
  ShoppingCart,
  FileText
} from 'lucide-react';

interface OrdemCompra {
  id: number;
  fornecedor: string;
  item: string;
  quantidade: number;
  valorTotal: number;
  status: 'Rascunho' | 'Enviada' | 'Entregue';
  data: string;
}

export const ComprasView: React.FC = () => {
  const [ordens, setOrdens] = useState<OrdemCompra[]>([
    { id: 1, fornecedor: 'Distribuidora Bebidas SA', item: 'Coca-Cola 2L', quantidade: 24, valorTotal: 124.80, status: 'Entregue', data: '18/05/2026' },
    { id: 2, fornecedor: 'Panificadora Central Ltda', item: 'Pão de Queijo Congelado', quantidade: 100, valorTotal: 120.00, status: 'Enviada', data: '19/05/2026' },
  ]);

  const [sucesso, setSucesso] = useState<string | null>(null);
  const [fornecedorInput, setFornecedorInput] = useState('');
  const [itemInput, setItemInput] = useState('');
  const [qtdInput, setQtdInput] = useState('50');
  const [custoInput, setCustoInput] = useState('2.50');

  // Sugestões de compras com base em estoque crítico fictício
  const sugestoesInsumos = [
    { item: 'Chocolate Barra', estoqueAtual: 1, sugerido: 20, fornecedor: 'Doces Importadora Ltda', custoEstimado: 3.80 },
    { item: 'Coca-Cola 2L', estoqueAtual: 8, sugerido: 30, fornecedor: 'Distribuidora Bebidas SA', custoEstimado: 5.20 }
  ];

  const criarOrdemManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fornecedorInput || !itemInput) return;

    const qtd = parseInt(qtdInput) || 0;
    const custo = parseFloat(custoInput) || 0;

    const nova: OrdemCompra = {
      id: Date.now(),
      fornecedor: fornecedorInput,
      item: itemInput,
      quantidade: qtd,
      valorTotal: qtd * custo,
      status: 'Rascunho',
      data: new Date().toLocaleDateString('pt-BR')
    };

    setOrdens(prev => [nova, ...prev]);
    setFornecedorInput('');
    setItemInput('');
    setSucesso(`Ordem de Compra para "${nova.item}" criada como Rascunho com sucesso!`);
    setTimeout(() => setSucesso(null), 3000);
  };

  const encomendarSugestao = (sug: typeof sugestoesInsumos[0]) => {
    const nova: OrdemCompra = {
      id: Date.now(),
      fornecedor: sug.fornecedor,
      item: sug.item,
      quantidade: sug.sugerido,
      valorTotal: sug.sugerido * sug.custoEstimado,
      status: 'Enviada',
      data: new Date().toLocaleDateString('pt-BR')
    };

    setOrdens(prev => [nova, ...prev]);
    setSucesso(`Ordem de Reposição Automática enviada com sucesso para ${sug.fornecedor}!`);
    setTimeout(() => setSucesso(null), 3000);
  };

  return (
    <div className="space-y-6">
      {sucesso && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-2 text-xs font-semibold animate-fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          <span>{sucesso}</span>
        </div>
      )}

      {/* Grid Superior */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Formulário de Ordem de Compra Manual */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <Plus className="w-4 h-4 text-indigo-600 mr-2" /> Emitir Ordem de Compra
          </h3>

          <form onSubmit={criarOrdemManual} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">Fornecedor</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Ambev Distribuidora"
                value={fornecedorInput}
                onChange={(e) => setFornecedorInput(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-slate-700"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">Item / Insumo</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Coca-Cola 350ml lata"
                value={itemInput}
                onChange={(e) => setItemInput(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-slate-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">Quantidade</label>
                <input 
                  type="number" 
                  required 
                  value={qtdInput}
                  onChange={(e) => setQtdInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold text-slate-700 text-center"
                />
              </div>
              <div>
                <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">Preço Unitário (R$)</label>
                <input 
                  type="number" 
                  step="0.01"
                  required 
                  value={custoInput}
                  onChange={(e) => setCustoInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold text-slate-700 text-center"
                />
              </div>
            </div>

            <div className="flex items-end justify-end">
              <button 
                type="submit"
                className="w-full sm:w-auto px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
              >
                Gerar Rascunho
              </button>
            </div>
          </form>
        </div>

        {/* Reposição Sugerida (Estoque Crítico) */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
              <AlertTriangle className="w-4 h-4 text-amber-500 mr-2" /> Insumos Críticos
            </h3>
            <p className="text-[10px] text-slate-400 leading-normal">
              Itens do catálogo de vendas com estoque abaixo do mínimo exigido.
            </p>

            <div className="space-y-2">
              {sugestoesInsumos.map((sug, idx) => (
                <div key={idx} className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <h5 className="font-bold text-slate-800">{sug.item}</h5>
                    <p className="text-[10px] text-slate-500">
                      Estoque: <span className="text-rose-500 font-extrabold">{sug.estoqueAtual} un</span> • Sugerido: {sug.sugerido} un
                    </p>
                  </div>
                  <button 
                    onClick={() => encomendarSugestao(sug)}
                    className="flex items-center space-x-1 px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-[10px] transition-colors"
                  >
                    <ShoppingCart className="w-3 h-3" />
                    <span>Repor</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
            <span>Integração: Inteligente</span>
            <span>Sugestões: 2 ativas</span>
          </div>
        </div>
      </div>

      {/* Tabela de Ordens Recentes */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <FileText className="w-4 h-4 text-indigo-600 mr-2" /> Ordens de Compras Emitidas
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] text-slate-400 font-bold uppercase border-b border-slate-100">
                <th className="py-3 px-6">Fornecedor</th>
                <th className="py-3 px-6">Item Solicitado</th>
                <th className="py-3 px-6 text-center">Quantidade</th>
                <th className="py-3 px-6 text-right">Valor Total</th>
                <th className="py-3 px-6 text-center">Data</th>
                <th className="py-3 px-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-600 font-medium">
              {ordens.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-800">{ord.fornecedor}</td>
                  <td className="py-4 px-6 text-slate-700">{ord.item}</td>
                  <td className="py-4 px-6 text-center font-semibold text-slate-400">{ord.quantidade} un</td>
                  <td className="py-4 px-6 text-right font-black text-slate-800">R$ {ord.valorTotal.toFixed(2)}</td>
                  <td className="py-4 px-6 text-center text-slate-400 font-bold">{ord.data}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                      ord.status === 'Entregue'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        : ord.status === 'Enviada'
                        ? 'bg-blue-50 text-blue-700 border border-blue-100'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
