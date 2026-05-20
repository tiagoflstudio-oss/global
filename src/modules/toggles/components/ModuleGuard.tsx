import React from 'react';
import { useToggleStore, type ModuleToggles } from '../store/toggleStore';

interface ModuleGuardProps {
  module: keyof ModuleToggles;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const ModuleGuard: React.FC<ModuleGuardProps> = ({
  module,
  children,
  fallback = null,
}) => {
  const isEnabled = useToggleStore((state: any) => state.toggles[module]);

  if (!isEnabled) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

// Componente para exibir quando um recurso está inativo e o usuário tenta acessá-lo diretamente
export const ModuleDisabledFallback: React.FC<{ moduleName: string }> = ({
  moduleName,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white border border-slate-200 rounded-xl shadow-sm min-h-[300px] text-center">
      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636"
          />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-800 mb-2">
        Módulo {moduleName} Inativo
      </h3>
      <p className="text-sm text-slate-500 max-w-sm mb-6">
        Este módulo foi desligado através do Painel de Disjuntores. Ative-o na barra de configurações para visualizar seus dados.
      </p>
    </div>
  );
};
