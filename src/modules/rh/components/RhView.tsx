import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  DollarSign, 
  Briefcase, 
  CheckCircle2
} from 'lucide-react';

interface Colaborador {
  id: number;
  nome: string;
  cargo: string;
  departamento: string;
  salario: number;
  admissao: string;
}

interface RegistroPonto {
  id: number;
  colaborador: string;
  hora: string;
  tipo: 'Entrada' | 'Saída';
}

export const RhView: React.FC = () => {
  const [colaboradores] = useState<Colaborador[]>([
    { id: 1, nome: 'Tiago Souza', cargo: 'Dev Lead', departamento: 'Tecnologia', salario: 12500, admissao: '12/03/2024' },
    { id: 2, nome: 'João Oliveira', cargo: 'CMO / Growth', departamento: 'Marketing', salario: 8500, admissao: '01/08/2024' },
    { id: 3, nome: 'Alice Martins', cargo: 'Designer Senior', departamento: 'Produto', salario: 9000, admissao: '15/10/2024' },
  ]);

  const [pontos, setPontos] = useState<RegistroPonto[]>([
    { id: 1, colaborador: 'Tiago Souza', hora: '09:02', tipo: 'Entrada' },
    { id: 2, colaborador: 'João Oliveira', hora: '09:15', tipo: 'Entrada' },
  ]);

  const [pontoSucesso, setPontoSucesso] = useState<string | null>(null);
  const [colaboradorPonto, setColaboradorPonto] = useState('Tiago Souza');
  const [tipoPonto, setTipoPonto] = useState<'Entrada' | 'Saída'>('Entrada');

  const registrarPonto = (e: React.FormEvent) => {
    e.preventDefault();
    const agora = new Date();
    const horaFormatada = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    setPontos(prev => [
      {
        id: Date.now(),
        colaborador: colaboradorPonto,
        hora: horaFormatada,
        tipo: tipoPonto
      },
      ...prev
    ]);

    setPontoSucesso(`Registro de ${tipoPonto} para ${colaboradorPonto} realizado às ${horaFormatada}!`);
    setTimeout(() => setPontoSucesso(null), 3000);
  };

  const totalFolha = colaboradores.reduce((sum, col) => sum + col.salario, 0);

  return (
    <div className="space-y-6">
      {/* Cards de KPIs de RH */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Equipe Ativa</span>
            <span className="text-xl font-extrabold text-slate-800">{colaboradores.length} Colaboradores</span>
          </div>
          <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Folha Mensal</span>
            <span className="text-xl font-extrabold text-slate-800">R$ {totalFolha.toLocaleString('pt-BR')}</span>
          </div>
          <div className="bg-rose-50 p-3 rounded-xl text-rose-600">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Frequência Hoje</span>
            <span className="text-xl font-extrabold text-slate-800">100% de Presença</span>
          </div>
          <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {pontoSucesso && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-2 text-xs font-semibold animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>{pontoSucesso}</span>
        </div>
      )}

      {/* Grid de Seções */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Tabela de Colaboradores */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
              <Briefcase className="w-4 h-4 text-indigo-600 mr-2" /> Quadro de Funcionários
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] text-slate-400 font-bold uppercase border-b border-slate-100">
                  <th className="py-3 px-6">Nome</th>
                  <th className="py-3 px-6">Cargo</th>
                  <th className="py-3 px-6 text-right">Salário</th>
                  <th className="py-3 px-6 text-center">Admissão</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-600 font-medium">
                {colaboradores.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-800">{c.nome}</td>
                    <td className="py-4 px-6 text-slate-500">{c.cargo} ({c.departamento})</td>
                    <td className="py-4 px-6 text-right font-extrabold text-slate-800">R$ {c.salario.toLocaleString('pt-BR')}</td>
                    <td className="py-4 px-6 text-center text-slate-400">{c.admissao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Registro e Log de Ponto */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between min-h-[380px]">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
              <Clock className="w-4 h-4 text-indigo-600 mr-2" /> Ponto Eletrônico Coletivo
            </h3>

            {/* Form Ponto */}
            <form onSubmit={registrarPonto} className="space-y-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div>
                <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">Colaborador</label>
                <select 
                  value={colaboradorPonto} 
                  onChange={(e) => setColaboradorPonto(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                >
                  {colaboradores.map(c => (
                    <option key={c.id} value={c.nome}>{c.nome}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">Tipo</label>
                  <select 
                    value={tipoPonto} 
                    onChange={(e) => setTipoPonto(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                  >
                    <option value="Entrada">Entrada</option>
                    <option value="Saída">Saída</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button 
                    type="submit"
                    className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg transition-colors shadow-sm"
                  >
                    Registrar
                  </button>
                </div>
              </div>
            </form>

            {/* Listagem Ponto */}
            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Últimos Registros</span>
              {pontos.map(p => (
                <div key={p.id} className="flex items-center justify-between p-2 bg-slate-50 border border-slate-100 rounded-lg text-xs">
                  <span className="font-bold text-slate-700">{p.colaborador}</span>
                  <div className="flex items-center space-x-2">
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase ${
                      p.tipo === 'Entrada' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {p.tipo}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">{p.hora}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
            <span>Fuso Horário: GMT-3</span>
            <span>Status: Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};
