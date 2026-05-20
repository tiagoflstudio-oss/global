import React, { useState } from 'react';

interface CadastroProdutoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCadastrar: (produto: { nome: string; preco: number; estoque: number; categoria: string }) => void;
}

export const CadastroProdutoModal: React.FC<CadastroProdutoModalProps> = ({
  isOpen,
  onClose,
  onCadastrar,
}) => {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [estoque, setEstoque] = useState('10');
  const [categoria, setCategoria] = useState('Bebidas');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !preco) return;

    onCadastrar({
      nome,
      preco: parseFloat(preco) || 0,
      estoque: parseInt(estoque) || 0,
      categoria,
    });

    setNome('');
    setPreco('');
    setEstoque('10');
    setCategoria('Bebidas');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative animate-scale-up">
        <h3 className="text-base font-bold text-slate-800 mb-4">Novo Produto</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
              Nome do Produto
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Coca-Cola 350ml"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                Preço de Venda (R$)
              </label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="0.00"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                Estoque Inicial
              </label>
              <input
                type="number"
                required
                placeholder="10"
                value={estoque}
                onChange={(e) => setEstoque(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
              Categoria
            </label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
            >
              <option value="Bebidas">Bebidas</option>
              <option value="Alimentos">Alimentos</option>
              <option value="Doces">Doces</option>
              <option value="Outros">Outros</option>
            </select>
          </div>

          <div className="flex items-center space-x-3 pt-4 border-t border-slate-100 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-xl text-xs transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-xs transition-colors shadow-sm"
            >
              Adicionar ao Catálogo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
