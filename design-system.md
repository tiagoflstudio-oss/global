# 🎨 Manual de Identidade Visual e Design System - NexusERP v1.0

Este documento consolida as regras de design de interface e experiência de usuário (UI/UX) aplicadas no **NexusERP**. A meta é garantir uma interface premium, limpa e de alto impacto visual, ideal para demonstrações a parceiros e clientes.

---

## 🎨 Paleta de Cores (Tailwind CSS)

### 🧱 Estrutura e Superfícies
* **Fundo Geral do Sistema:** `bg-slate-50` (`#F8FAFC`) - Transmite frescor e foco na informação.
* **Menu Lateral (Sidebar):** `bg-slate-900` (`#0F172A`) com gradientes leves e bordas sutis. Fornece o contraste perfeito e modernidade.
* **Menus Ativos & Destaques:** `bg-indigo-600` / `bg-indigo-950` - Define o fluxo de foco principal.
* **Cards e Painéis:** `bg-white` com bordas sutis em `border-slate-200` e cantos com arredondamento `rounded-2xl` (`1rem`).

### 🏷️ Status de Negócios e Feedbacks
* **Sucesso / Lucratividade (Vendas/Caixa/Frequência):** `text-emerald-600` e fundos em `bg-emerald-50` (com borda `border-emerald-100`).
* **Atenção / Alertas (Fiado/Kanban Médio/Estoque Crítico):** `text-amber-600` e fundos em `bg-amber-50` (com borda `border-amber-100`).
* **Crítico / Risco (Inadimplência/Estoque Baixo/Prioridade Alta):** `text-rose-500` / `text-rose-600` e fundos em `bg-rose-50`.

---

## 📐 Layout, Tipografia e Micro-Interações

* **Tipografia:** Sem serifa, priorizando fontes modernas como **Inter**, **Outfit** ou **Geist**, com pesos bem definidos (de `font-medium` a `font-black` para números de faturamento).
* **Grid e Alinhamento:** Espaçamentos múltiplos de 4 (ex: `space-y-6`, `p-6` para cards, `gap-4`).
* **Header Superior Premium:**
  * O header do sistema possui a rota atual do breadcrumb no lado esquerdo (`text-slate-800 font-extrabold`).
  * No lado direito, alinha:
    * Uma barra de pesquisa falsa elegante.
    * Um botão de notificações com sino e badge vermelho `3` para alertas urgentes do estoque.
    * O avatar circular roxo com iniciais brancas (`JD`) representando o usuário atual.
* **Micro-animações:**
  * Estados de hover em botões com transições suaves (`transition-colors duration-200`).
  * Transições dinâmicas no fechamento ou abertura de rotas e alertas utilizando `animate-fade-in`.

---

## 🧱 Padrão de Componente: Feature Toggle Switch
As chaves que gerenciam a modularidade ativa na tela de Configuração seguem o padrão tátil abaixo (Tailwind):
```tsx
<button 
  onClick={() => toggle(modulo)}
  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out relative ${
    ativo ? 'bg-indigo-600' : 'bg-slate-200'
  }`}
>
  <div 
    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
      ativo ? 'translate-x-6' : 'translate-x-0'
    }`} 
  />
</button>
```

---

## 💻 Padrão de Gráficos e Tabelas
* **Gráficos:** Desenhar sempre em Tailwind puro de forma vertical (como o funil de CRM), usando colunas com alturas proporcionais dinâmicas, cantos superiores arredondados (`rounded-t-lg`) e efeito de brilho com hover.
* **Tabelas:** Linhas com fundo zebrado sutil, hover ativo (`hover:bg-slate-50/50`) e badges pretos com bordas para a identificação rápida do status do registro.