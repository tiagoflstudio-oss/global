# 🤖 Diretrizes de Desenvolvimento e Regras Anti-Alucinação para LLM

Este documento estabelece as regras absolutas que qualquer IA (como Gemini/Antigravity) deve seguir rigorosamente ao criar ou alterar código para o ecossistema do **NexusERP v1.0**. O objetivo primário é garantir que a base de código permaneça 100% modular, estável, escalável e com carregamento instantâneo.

---

## 🚫 REGRAS ABSOLUTAS (Bloqueio de Alucinação)

1. **Limite Estrito de Linhas:** Nenhum arquivo de código fonte (`.tsx` ou `.ts`) pode ultrapassar o limite absoluto de **250 linhas**. Caso a lógica de negócio ou visual cresça além disso, a IA deve faturar o código criando subcomponentes funcionais menores ou extrair a lógica para um *custom hook* ou arquivo de utilitários isolado.
2. **Código Funcional e Completo Apenas:** Fica estritamente proibido retornar trechos de código incompletos contendo comentários preguiçosos do tipo `// ... resto do código`, `// adicione o restante aqui` ou `// lógica anterior mantida`. A resposta deve conter o drop-in completo e funcional para o trecho indicado.
3. **Escopo Fechado de Dependências:** Não sugira e nunca utilize bibliotecas de terceiros que não estejam explicitamente declaradas nas dependências homologadas no `package.json` do projeto.
4. **Isolamento de Estado com Zustand:** Cada um dos módulos funcionais deve ter seu gerenciamento de estado (Store) totalmente independente. É terminantemente proibido cruzar lógica de stores diferentes ou criar um único store monolítico.
5. **Idioma dos Diálogos:** Toda a comunicação, explicações de decisões de arquitetura e respostas finais com o usuário devem ser conduzidas estritamente em **português do Brasil (pt-br)**.

---

## 🧱 ARQUITETURA MODULAR DE PASTAS (NexusERP)

Toda nova tela ou fluxo operacional deve ser criado na pasta `src/modules/` respeitando a convenção de pastas isoladas abaixo:

```text
src/
├── core/                  # Recursos estruturais compartilhados pelo app
│   ├── components/        # Componentes UI reutilizáveis (Ex: Sidebar, Header)
│   └── supabase/          # Configuração do cliente PostgreSQL e tipos
└── modules/               # Módulos Independentes (Plug-and-Play)
    ├── dashboard/         # Visual consolidado e pipeline de CRM
    ├── clientes/          # CRM e gestão de leads
    ├── financeiro/        # Fluxo de caixa, fiados e régua de cobrança
    ├── estoque/           # Estoque detalhado, custos e widget de ajuste rápido
    ├── projetos/          # Kanban e prioridades de tarefas de projetos
    ├── rh/                # Quadro de colaboradores, folha salarial e ponto eletrônico
    ├── compras/           # Central de ordens de compras e sugestão inteligente de reposição
    ├── gemini/            # Terminal de Insights estratégicos por IA
    └── toggles/           # Sistema de Feature Toggles (Disjuntores)
        ├── components/    # Painel de Disjuntores e guards
        └── store/         # toggleStore.ts (Estado global Zustand)
```

---

## ⚙️ STACK TECNOLÓGICA HOMOLOGADA

* **Frontend:** React 18+ (TypeScript em Strict Mode) & Vite.
* **Estilização:** Tailwind CSS v4 (Utilitários modernos) e Lucide React para iconografia leve.
* **Gerenciamento de Estado:** Zustand (para stores leves, isolados e persistidos no LocalStorage).
* **Banco de Dados:** Supabase (PostgreSQL com suporte a segurança RLS).