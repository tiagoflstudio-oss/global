import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  Terminal, 
  HelpCircle,
  TrendingUp,
  Package,
  Heart
} from 'lucide-react';

interface Insight {
  tipo: 'faturamento' | 'estoque' | 'leads';
  titulo: string;
  conteudo: React.ReactNode;
}

export const GeminiView: React.FC = () => {
  const [carregando, setCarregando] = useState(false);
  const [resposta, setResposta] = useState<Insight | null>({
    tipo: 'faturamento',
    titulo: 'Análise Preditiva de Faturamento Mensal',
    conteudo: (
      <div className="space-y-3 text-xs leading-relaxed">
        <p className="text-slate-600 font-medium">
          Com base nas vendas consolidadas e na taxa de crescimento atual de **12.4%**, a previsão do Gemini para os próximos meses indica:
        </p>
        <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Junho/2026 (Projetado)</span>
            <span className="text-base font-extrabold text-slate-800">R$ 94.410,00</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Julho/2026 (Projetado)</span>
            <span className="text-base font-extrabold text-slate-800">R$ 106.120,00</span>
          </div>
        </div>
        <p className="text-indigo-600 font-semibold flex items-center">
          💡 Dica Cognitiva: Aumente o investimento em CRM para capturar a demanda de prospecções de alta probabilidade.
        </p>
      </div>
    )
  });

  const gerarInsight = (tipo: 'faturamento' | 'estoque' | 'leads') => {
    setCarregando(true);
    setResposta(null);

    setTimeout(() => {
      setCarregando(false);
      if (tipo === 'faturamento') {
        setResposta({
          tipo: 'faturamento',
          titulo: 'Análise Preditiva de Faturamento Mensal',
          conteudo: (
            <div className="space-y-3 text-xs leading-relaxed">
              <p className="text-slate-600 font-medium">
                Com base nas vendas consolidadas e na taxa de crescimento atual de **12.4%**, a previsão do Gemini para os próximos meses indica:
              </p>
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Junho/2026 (Projetado)</span>
                  <span className="text-base font-extrabold text-indigo-700">R$ 94.410,00</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Julho/2026 (Projetado)</span>
                  <span className="text-base font-extrabold text-indigo-700">R$ 106.120,00</span>
                </div>
              </div>
              <p className="text-indigo-600 font-semibold">
                💡 Dica Cognitiva: Aumente o estoque em 15% nos finais de semana para otimizar os horários de pico observados no PDV.
              </p>
            </div>
          )
        });
      } else if (tipo === 'estoque') {
        setResposta({
          tipo: 'estoque',
          titulo: 'Diagnóstico & Otimização de Estoque',
          conteudo: (
            <div className="space-y-3 text-xs leading-relaxed">
              <p className="text-slate-600 font-medium">
                Identifiquei anomalias de escassez e gargalos de inventário para os itens:
              </p>
              <div className="space-y-2">
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-[11px]">Chocolate Barra</span>
                  <span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded text-[9px] font-black uppercase">Crítico (1 un)</span>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-[11px]">Coca-Cola 2L</span>
                  <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[9px] font-black uppercase">Alerta (8 un)</span>
                </div>
              </div>
              <p className="text-indigo-600 font-semibold">
                💡 Dica Cognitiva: Use a "Reposição em 1 clique" na aba de Compras para sanar esses gargalos preventivamente.
              </p>
            </div>
          )
        });
      } else {
        setResposta({
          tipo: 'leads',
          titulo: 'Análise de Sentimento do Funil CRM',
          conteudo: (
            <div className="space-y-3 text-xs leading-relaxed">
              <p className="text-slate-600 font-medium">
                Análise heurística de satisfação e propensão de conversão dos 247 leads ativos:
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">Entusiastas</span>
                  <span className="text-base font-extrabold text-emerald-700">64%</span>
                </div>
                <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-xl">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">Neutros</span>
                  <span className="text-base font-extrabold text-amber-700">28%</span>
                </div>
                <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-xl">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">Em Risco</span>
                  <span className="text-base font-extrabold text-rose-700">8%</span>
                </div>
              </div>
              <p className="text-indigo-600 font-semibold">
                💡 Dica Cognitiva: Leads "Em Risco" necessitam de contato via WhatsApp com ofertas promocionais personalizadas.
              </p>
            </div>
          )
        });
      }
    }, 1200);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Botões Rápidos e Comandos */}
      <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between h-[420px]">
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <Terminal className="w-4 h-4 text-indigo-600 mr-2" /> Consultas Padrão IA
          </h3>
          <p className="text-[11px] text-slate-400 leading-normal">
            Selecione uma categoria de inteligência cognitiva para obter diagnósticos em tempo real baseados no banco de dados consolidado.
          </p>

          <div className="space-y-2">
            <button
              onClick={() => gerarInsight('faturamento')}
              disabled={carregando}
              className="w-full flex items-center space-x-2.5 px-3.5 py-3 border border-slate-200 hover:border-indigo-400 bg-slate-50 hover:bg-white rounded-xl text-left text-xs font-bold text-slate-700 transition-all"
            >
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <span>Previsão de Faturamento</span>
            </button>

            <button
              onClick={() => gerarInsight('estoque')}
              disabled={carregando}
              className="w-full flex items-center space-x-2.5 px-3.5 py-3 border border-slate-200 hover:border-indigo-400 bg-slate-50 hover:bg-white rounded-xl text-left text-xs font-bold text-slate-700 transition-all"
            >
              <Package className="w-4 h-4 text-amber-500" />
              <span>Diagnóstico de Estoque</span>
            </button>

            <button
              onClick={() => gerarInsight('leads')}
              disabled={carregando}
              className="w-full flex items-center space-x-2.5 px-3.5 py-3 border border-slate-200 hover:border-indigo-400 bg-slate-50 hover:bg-white rounded-xl text-left text-xs font-bold text-slate-700 transition-all"
            >
              <Heart className="w-4 h-4 text-rose-500" />
              <span>Sentimento dos Leads (CRM)</span>
            </button>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center space-x-2 text-[10px] text-slate-400 font-bold uppercase">
          <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
          <span>Modelo: Gemini 1.5 Pro</span>
        </div>
      </div>

      {/* Terminal de Respostas da IA */}
      <div className="lg:col-span-2 bg-[#1e1e2d] text-slate-200 rounded-2xl p-6 shadow-xl flex flex-col justify-between h-[420px] border border-slate-800">
        <div className="space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
            <div className="bg-indigo-600/20 p-2 rounded-xl text-indigo-400 border border-indigo-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white tracking-wide leading-none">Assistente Inteligente Gemini</h4>
              <span className="text-[9px] text-indigo-400 font-bold uppercase mt-1 block">Análise Cognitiva Avançada</span>
            </div>
          </div>

          <div className="min-h-[220px] flex items-center justify-center">
            {carregando ? (
              <div className="flex flex-col items-center justify-center space-y-3">
                <Sparkles className="w-10 h-10 text-indigo-500 animate-spin" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest animate-pulse">
                  Consultando base de dados e gerando insights...
                </p>
              </div>
            ) : resposta ? (
              <div className="w-full bg-white text-slate-800 p-5 rounded-2xl shadow-lg border border-slate-100 animate-scale-up">
                <h5 className="text-xs font-extrabold text-slate-900 border-b border-slate-100 pb-2.5 mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 text-indigo-600 mr-2" /> {resposta.titulo}
                </h5>
                {resposta.conteudo}
              </div>
            ) : (
              <div className="text-center space-y-2 text-slate-500">
                <Bot className="w-12 h-12 text-slate-700 mx-auto" />
                <p className="text-xs font-bold">Terminal Pronto</p>
                <p className="text-[10px]">Selecione uma consulta padrão para interagir com o Gemini.</p>
              </div>
            )}
          </div>
        </div>

        {/* Input simulado de chat */}
        <div className="flex items-center space-x-2.5 pt-3 border-t border-slate-800">
          <input 
            type="text" 
            disabled 
            placeholder="Pergunte ao Gemini (Ex: Qual o faturamento previsto do fiado?)..."
            className="flex-1 bg-slate-800/40 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-400 focus:outline-none placeholder-slate-600"
          />
          <button 
            disabled 
            className="p-2.5 bg-indigo-600 text-white rounded-xl cursor-not-allowed opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
