import { create } from 'zustand';

export interface ModuleToggles {
  dashboard: boolean;
  crm: boolean;
  fiado: boolean;
  pdv: boolean;
  estoque: boolean;
  projetos: boolean;
  rh: boolean;
  compras: boolean;
  gemini: boolean;
}

interface ToggleState {
  toggles: ModuleToggles;
  toggleModule: (module: keyof ModuleToggles) => void;
  setToggles: (newToggles: Partial<ModuleToggles>) => void;
}

const STORAGE_KEY = 'erp_crm_module_toggles';

const defaultToggles: ModuleToggles = {
  dashboard: true,
  crm: true,
  fiado: true,
  pdv: true,
  estoque: true,
  projetos: true,
  rh: true,
  compras: true,
  gemini: true,
};

const getInitialToggles = (): ModuleToggles => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultToggles, ...JSON.parse(saved) } : defaultToggles;
  } catch {
    return defaultToggles;
  }
};

export const useToggleStore = create<ToggleState>((set) => ({
  toggles: getInitialToggles(),
  toggleModule: (module) =>
    set((state) => {
      const updated = {
        ...state.toggles,
        [module]: !state.toggles[module],
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { toggles: updated };
    }),
  setToggles: (newToggles) =>
    set((state) => {
      const updated = {
        ...state.toggles,
        ...newToggles,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { toggles: updated };
    }),
}));

