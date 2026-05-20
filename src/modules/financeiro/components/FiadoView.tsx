import React, { useState } from 'react';
import { 
  DollarSign, 
  Clock, 
  MessageCircle, 
  Copy, 
  Check, 
  AlertTriangle,
  ArrowUpRight,
  TrendingDown
} from 'lucide-react';

interface FiadoRegistro {
  id: number;
  cliente: string;
  telefone: string;
  valor: number;
  dataLancamento: string;
  diasAtraso: number;
}

export const FiadoView: React.FC = () => {
  const [registros] = useState<FiadoRegistro[]>([
    { id: 1, cliente: 'Maria Oliveira', telefone: '5511977776666', valor: 85.50, dataLancamento: '19/04/2026', diasAtraso: 30 },
    { id: 2, cliente: 'Ana Souza', telefone: '5511955554444', valor: 45.00, dataLancamento: '05/05/2026', diasAtraso: 14 },
    { id: 3, cliente: 'Marcos Lima', telefone: '5511944443333', valor: 120.00, dataLancamento: '12/05/2026', diasAtraso: 7 },
  ]);

  const [copiadoId, setCopiadoId] = useState<number | null>(null);

  // Função para gerar mensagem amigável com base nos dias de atraso
  const obterMensagemCobranca = (reg: FiadoRegistro) => {
    const primeiroNome = reg.cliente.split(' ')[0];
    const valorFormatado = reg.valor.toFixed(2);
    
    if (reg.diasAtraso > 20) {
      return `Olá, ${primeiroNome}! Tudo bem? Passando para te lembrar daquele saldo pendente no valor de R$ ${valorFormatado} feito em ${reg.dataLancamento}. Como já passou um tempinho, conseguimos agendar um dia para acertar? Me avisa por aqui. Abraços!`;
    } else if (reg.diasAtraso > 10) {
      return `Oi, ${primeiroNome}! Espero que esteja bem. 😊 Passando para lembrar que temos uma pendência de R$ ${valorFormatado} que venceu recentemente. Conseguimos acertar esta semana? Qualquer dúvida estou à disposição!`;
    } else {
      return `Olá, ${primeiroNome}! 😊 Tudo bem por aí? Só passando para lembrar com carinho da nossa conta de R$ ${valorFormatado} lançada em ${reg.dataLancamento}. Se puder dar uma olhadinha quando tiver um tempo, eu agradeço!`;
    }
  };

  const copiarParaClipboard = (reg: FiadoRegistro) => {
    const msg = obterMensagemCobranca(reg);
    navigator.clipboard.writeText(msg).then(() => {
      setCopiadoId(reg.id);
      setTimeout(() => setCopiadoId(null), 2500);
    });
  };

  const totalEmAberto = registros.reduce((sum, reg) => sum + reg.valor, 0);

  return (
    <div className="space-y-6">
      {/* Finance Overview Cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Card: Total Aberto */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Total no Fiado a Receber</span>
            <span className="text-2xl font-bold text-slate-800">R$ {totalEmAberto.toFixed(2)}</span>
            <span className="text-[10px] text-amber-600 font-semibold flex items-center">
              <Clock className="w-3.5 h-3.5 mr-0.5" /> {registros.length} clientes com saldo devedor
            </span>
          </div>
          <div className="bg-amber-50 p-3.5 rounded-2xl text-amber-600">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Card: Adimplência */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Índice de Recebimento</span>
            <span className="text-2xl font-bold text-slate-800">92.4%</span>
            <span className="text-[10px] text-emerald-600 font-semibold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> +2.1% no último mês
            </span>
          </div>
          <div className="bg-emerald-50 p-3.5 rounded-2xl text-emerald-600">
            <TrendingDown className="w-6 h-6 transform rotate-180" />
          </div>
        </div>
      </div>

      {/* Tabela de Devedores */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center">
            <AlertTriangle className="w-4 h-4 text-amber-500 mr-2 animate-bounce" /> Contas a Receber & Régua de Cobrança
          </h3>
          <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-bold uppercase">
            Notificações Prontas
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] text-slate-400 font-bold uppercase border-b border-slate-100">
                <th className="py-4 px-6">Devedor</th>
                <th className="py-4 px-6">Lançamento</th>
                <th className="py-4 px-6">Atraso</th>
                <th className="py-4 px-6">Valor em Aberto</th>
                <th className="py-4 px-6 text-center">Ação de Cobrança</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
              {registros.length > 0 ? (
                registros.map((reg) => (
                  <tr key={reg.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-semibold text-slate-800 text-sm">{reg.cliente}</div>
                    </td>
                    <td className="py-4 px-6 text-slate-400 font-semibold">{reg.dataLancamento}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        reg.diasAtraso > 20 
                          ? 'bg-rose-50 text-rose-700 border border-rose-100' 
                          : 'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {reg.diasAtraso} dias
                      </span>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-800">
                      R$ {reg.valor.toFixed(2)}
                    </td>
                    <td className="py-4 px-6 flex justify-center space-x-2 items-center">
                      {/* Botão Copiar Mensagem */}
                      <button
                        onClick={() => copiarParaClipboard(reg)}
                        className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                          copiadoId === reg.id
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                            : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                        }`}
                        title="Copiar mensagem de cobrança amigável"
                      >
                        {copiadoId === reg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Copiar Aviso</span>
                          </>
                        )}
                      </button>

                      {/* Botão Direto WhatsApp */}
                      <a
                        href={`https://wa.me/${reg.telefone}?text=${encodeURIComponent(obterMensagemCobranca(reg))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-colors shadow-sm shadow-emerald-600/10"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Chamar</span>
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    Nenhuma pendência no fiado registrada! Parabéns, carteira 100% limpa.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dica da Régua de Cobrança */}
      <div className="bg-slate-900 text-slate-300 p-6 rounded-2xl shadow-md space-y-2">
        <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center">
          💡 Como funciona a Régua de Cobrança Inteligente?
        </h4>
        <p className="text-xs leading-relaxed text-slate-400">
          Nossa régua calcula o atraso do cliente e gera mensagens personalizadas. Para atrasos curtos (até 10 dias), envia lembretes leves e carinhosos. Para atrasos moderados (até 20 dias), mensagens com lembrete de agenda. Para atrasos longos (mais de 20 dias), propõe renegociações gentis. Você pode copiar o aviso ou chamar o cliente direto no WhatsApp!
        </p>
      </div>
    </div>
  );
};
