import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  CheckCircle,
  AlertTriangle,
  Package
} from 'lucide-react';
import { CadastroProdutoModal } from './CadastroProdutoModal';

interface Produto {
  id: number;
  nome: string;
  preco: number;
  estoque: number;
  categoria: string;
}

interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}

export const PdvView: React.FC = () => {
  const [produtos, setProdutos] = useState<Produto[]>([
    { id: 1, nome: 'Coca-Cola 2L', preco: 9.50, estoque: 8, categoria: 'Bebidas' },
    { id: 2, nome: 'Salgado Assado', preco: 6.00, estoque: 15, categoria: 'Alimentos' },
    { id: 3, nome: 'Pão de Queijo un', preco: 3.50, estoque: 25, categoria: 'Alimentos' },
    { id: 4, nome: 'Café Expresso', preco: 4.50, estoque: 30, categoria: 'Bebidas' },
    { id: 5, nome: 'Chocolate Barra', preco: 7.00, estoque: 1, categoria: 'Doces' },
  ]);

  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [sucesso, setSucesso] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);

  const handleCadastrarProduto = (novo: Omit<Produto, 'id'>) => {
    setProdutos((prev) => [{ id: Date.now(), ...novo }, ...prev]);
  };

  const adicionarAoCarrinho = (produto: Produto) => {
    if (produto.estoque <= 0) return;

    setCarrinho((prev) => {
      const existente = prev.find((item) => item.produto.id === produto.id);
      
      // Verifica limite de estoque
      if (existente) {
        if (existente.quantidade >= produto.estoque) return prev;
        return prev.map((item) =>
          item.produto.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...prev, { produto, quantidade: 1 }];
    });
  };

  const alterarQuantidade = (produtoId: number, incremento: number) => {
    setCarrinho((prev) => {
      const item = prev.find((i) => i.produto.id === produtoId);
      if (!item) return prev;

      const novaQtde = item.quantidade + incremento;
      
      // Limite estoque
      const prodOriginal = produtos.find(p => p.id === produtoId);
      if (prodOriginal && novaQtde > prodOriginal.estoque) return prev;

      if (novaQtde <= 0) {
        return prev.filter((i) => i.produto.id !== produtoId);
      }
      return prev.map((i) =>
        i.produto.id === produtoId ? { ...i, quantidade: novaQtde } : i
      );
    });
  };

  const removerDoCarrinho = (produtoId: number) => {
    setCarrinho((prev) => prev.filter((item) => item.produto.id !== produtoId));
  };

  const finalizarVenda = () => {
    if (carrinho.length === 0) return;

    // Atualiza estoque local fictício
    setProdutos((prevProdutos) =>
      prevProdutos.map((prod) => {
        const itemCarrinho = carrinho.find((item) => item.produto.id === prod.id);
        if (itemCarrinho) {
          return { ...prod, estoque: prod.estoque - itemCarrinho.quantidade };
        }
        return prod;
      })
    );

    setCarrinho([]);
    setSucesso(true);
    setTimeout(() => setSucesso(false), 3000);
  };

  const totalCarrinho = carrinho.reduce(
    (sum, item) => sum + item.produto.preco * item.quantidade,
    0
  );

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Catálogo de Produtos */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <Package className="w-4 h-4 text-indigo-600 mr-2" /> Catálogo de Produtos
          </h3>
          <button
            onClick={() => setMostrarModal(true)}
            className="flex items-center space-x-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-xs transition-colors shadow-sm shadow-indigo-600/10"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Cadastrar Produto</span>
          </button>
        </div>
        
        {sucesso && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-2 text-xs font-semibold animate-bounce">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>Venda Finalizada com Sucesso! O estoque foi atualizado.</span>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          {produtos.map((prod) => {
            const esgotado = prod.estoque <= 0;
            const estoqueCritico = prod.estoque > 0 && prod.estoque <= 3;

            return (
              <button
                key={prod.id}
                disabled={esgotado}
                onClick={() => adicionarAoCarrinho(prod)}
                className={`p-4 bg-white border rounded-xl text-left flex flex-col justify-between h-[115px] transition-all relative ${
                  esgotado 
                    ? 'border-slate-200 opacity-50 cursor-not-allowed'
                    : 'border-slate-200 hover:border-indigo-400 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider block">
                      {prod.categoria}
                    </span>
                    {estoqueCritico && (
                      <span className="flex items-center text-[9px] text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">
                        <AlertTriangle className="w-2.5 h-2.5 mr-0.5" /> Baixo
                      </span>
                    )}
                  </div>
                  <h4 className="font-semibold text-slate-800 text-sm mt-1">{prod.nome}</h4>
                </div>
                <div className="flex items-center justify-between w-full mt-2">
                  <span className="text-sm font-bold text-slate-900">
                    R$ {prod.preco.toFixed(2)}
                  </span>
                  <span className={`text-[10px] font-semibold ${esgotado ? 'text-rose-500' : 'text-slate-400'}`}>
                    {esgotado ? 'Esgotado' : `${prod.estoque} un em estoque`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Carrinho de Compras */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col justify-between min-h-[400px]">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <ShoppingBag className="w-4 h-4 text-indigo-600 mr-2" /> Carrinho
          </h3>
          <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
            {carrinho.reduce((sum, item) => sum + item.quantidade, 0)} itens
          </span>
        </div>

        {/* Lista Itens Carrinho */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[300px]">
          {carrinho.length > 0 ? (
            carrinho.map((item) => (
              <div 
                key={item.produto.id} 
                className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl"
              >
                <div className="space-y-0.5 flex-1">
                  <h5 className="font-semibold text-xs text-slate-800">{item.produto.nome}</h5>
                  <span className="text-[10px] text-slate-400 font-bold">
                    R$ {(item.produto.preco * item.quantidade).toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {/* Qtde Selector */}
                  <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
                    <button 
                      onClick={() => alterarQuantidade(item.produto.id, -1)}
                      className="p-1 hover:bg-slate-50 text-slate-400 hover:text-slate-600"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs font-bold text-slate-800">{item.quantidade}</span>
                    <button 
                      onClick={() => alterarQuantidade(item.produto.id, 1)}
                      className="p-1 hover:bg-slate-50 text-slate-400 hover:text-slate-600"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Remove */}
                  <button 
                    onClick={() => removerDoCarrinho(item.produto.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400 h-full">
              <ShoppingBag className="w-8 h-8 text-slate-300 mb-2" />
              <p className="text-xs font-medium">Carrinho Vazio</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Selecione produtos para iniciar a venda.</p>
            </div>
          )}
        </div>

        {/* Footer Carrinho */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-500">Valor Total</span>
            <span className="text-lg font-bold text-slate-800">
              R$ {totalCarrinho.toFixed(2)}
            </span>
          </div>

          <button
            onClick={finalizarVenda}
            disabled={carrinho.length === 0}
            className={`w-full py-3 text-center text-xs font-bold rounded-xl text-white shadow-md transition-colors ${
              carrinho.length === 0
                ? 'bg-slate-300 shadow-none cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/10'
            }`}
          >
            Finalizar Pedido
          </button>
        </div>
      </div>

      {/* Modal de Cadastro de Produto */}
      <CadastroProdutoModal 
        isOpen={mostrarModal} 
        onClose={() => setMostrarModal(false)} 
        onCadastrar={handleCadastrarProduto} 
      />
    </div>
  );
};
