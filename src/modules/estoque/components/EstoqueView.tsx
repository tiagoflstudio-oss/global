import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Minus,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';

interface ItemEstoque {
  id: number;
  nome: string;
  custo: number;
  venda: number;
  quantidade: number;
  minimo: number;
  categoria: string;
}

export const EstoqueView: React.FC = () => {
  const [estoque, setEstoque] = useState<ItemEstoque[]>([
    { id: 1, nome: 'Coca-Cola 2L', custo: 5.20, venda: 9.50, quantidade: 8, minimo: 5, categoria: 'Bebidas' },
    { id: 2, nome: 'Salgado Assado', custo: 2.50, venda: 6.00, quantidade: 15, minimo: 10, categoria: 'Alimentos' },
    { id: 3, nome: 'Pão de Queijo un', custo: 1.20, venda: 3.50, quantidade: 25, minimo: 15, categoria: 'Alimentos' },
    { id: 4, nome: 'Café Expresso', custo: 1.00, venda: 4.50, quantidade: 30, minimo: 8, categoria: 'Bebidas' },
    { id: 5, nome: 'Chocolate Barra', custo: 3.80, venda: 7.00, quantidade: 1, minimo: 5, categoria: 'Doces' },
  ]);

  const [sucesso, setSucesso] = useState<string | null>(null);
  const [selecionado, setSelecionado] = useState<number>(1);
  const [qtdAjuste, setQtdAjuste] = useState<string>('5');

  const realizarAjuste = (tipo: 'entrada' | 'saida') => {
    const valor = parseInt(qtdAjuste) || 0;
    if (valor <= 0) return;

    setEstoque(prev => prev.map(item => {
      if (item.id === selecionado) {
        const novaQtd = tipo === 'entrada' ? item.quantidade + valor : Math.max(0, item.quantidade - valor);
        setSucesso(`Estoque de "${item.nome}" ajustado com sucesso para ${novaQtd} unidades!`);
        setTimeout(() => setSucesso(null), 3000);
        return { ...item, quantidade: novaQtd };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Alerta de Sucesso */}
      {sucesso && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-2 text-xs font-semibold animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>{sucesso}</span>
        </div>
      )}

      {/* Seção superior de ajuste manual */}
      <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <Package className="w-4 h-4 text-indigo-600 mr-2" /> Ajuste Rápido de Inventário
          </h3>
          <p className="text-[11px] text-slate-500">Registre entradas de mercadorias ou perdas manuais no estoque.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={selecionado}
            onChange={(e) => setSelecionado(Number(e.target.value))}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-slate-700"
          >
            {estoque.map(item => (
              <option key={item.id} value={item.id}>{item.nome}</option>
            ))}
          </select>

          <input 
            type="number" 
            placeholder="Qtd"
            value={qtdAjuste}
            onChange={(e) => setQtdAjuste(e.target.value)}
            className="w-16 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold text-center text-slate-700"
          />

          <button
            onClick={() => realizarAjuste('entrada')}
            className="flex items-center space-x-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Entrada</span>
          </button>

          <button
            onClick={() => realizarAjuste('saida')}
            className="flex items-center space-x-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-xl text-xs transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
            <span>Saída</span>
          </button>
        </div>
      </div>

      {/* Tabela do Inventário */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Tabela Geral do Estoque</h3>
          <span className="text-[10px] text-slate-400 font-semibold uppercase">Total de Itens: {estoque.length}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] text-slate-400 font-bold uppercase border-b border-slate-100">
                <th className="py-3 px-6">Produto</th>
                <th className="py-3 px-6">Categoria</th>
                <th className="py-3 px-6 text-right">Preço de Custo</th>
                <th className="py-3 px-6 text-right">Preço de Venda</th>
                <th className="py-3 px-6 text-right">Margem / Lucro</th>
                <th className="py-3 px-6 text-center">Mínimo Exigido</th>
                <th className="py-3 px-6 text-right">Quantidade Atual</th>
                <th className="py-3 px-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-600 font-medium">
              {estoque.map((item) => {
                const lucro = item.venda - item.custo;
                const margem = (lucro / item.venda) * 100;
                const critico = item.quantidade <= item.minimo;
                const esgotado = item.quantidade === 0;

                return (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-800">{item.nome}</td>
                    <td className="py-4 px-6">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold uppercase">
                        {item.categoria}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right font-semibold text-slate-400">R$ {item.custo.toFixed(2)}</td>
                    <td className="py-4 px-6 text-right font-bold text-slate-800">R$ {item.venda.toFixed(2)}</td>
                    <td className="py-4 px-6 text-right text-emerald-600 font-bold">
                      R$ {lucro.toFixed(2)} ({margem.toFixed(0)}%)
                    </td>
                    <td className="py-4 px-6 text-center text-slate-400 font-bold">{item.minimo} un</td>
                    <td className={`py-4 px-6 text-right font-black ${critico ? 'text-rose-500' : 'text-slate-800'}`}>
                      {item.quantidade} un
                    </td>
                    <td className="py-4 px-6 text-center">
                      {esgotado ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-rose-50 text-rose-700 border border-rose-100">
                          Esgotado
                        </span>
                      ) : critico ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-amber-50 text-amber-700 border border-amber-100">
                          <AlertTriangle className="w-2.5 h-2.5 mr-0.5" /> Baixo Nível
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-emerald-50 text-emerald-700 border border-emerald-100">
                          Excelente
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
