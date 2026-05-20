# 🚀 NexusERP v1.0 - Ecossistema ERP+CRM Modular Avançado

O **NexusERP** é um sistema completo e inovador de gestão empresarial (ERP), controle de relacionamento com clientes (CRM) e automação operacional de alto impacto, desenvolvido sob o conceito de **Modularidade Reativa Plug-and-Play**. Ele permite que micro e pequenos empreendedores gerenciem todos os setores do negócio sem telas complexas e com ativação flexível.

---

## ✨ Diferenciais Estratégicos e Técnicos

* **Modularidade Reativa (Disjuntores):** Ative ou desative seções inteiras de forma instantânea por meio de chaves liga/desliga (Feature Toggles). O sistema se reajusta dinamicamente na Sidebar, Dashboard e Roteamento.
* **Layout Premium de Alta Fidelidade:** Alinhamento estrito a designs modernos, com paleta sofisticada Slate/Indigo, cabeçalho superior contendo busca, notificações ativas (sino com badge `3`), avatar premium do usuário (`JD`) e barras laterais dinâmicas com badges cirúrgicos.
* **Estabilidade e Leveza:** Construído em React 18, Vite e Tailwind CSS v4, com compilação 100% limpa no TypeScript.
* **Arquitetura Anti-Monolítica:** Cada módulo gerencia seu próprio estado isoladamente através de stores individuais com Zustand, respeitando o limite absoluto de no máximo 250 linhas de código por componente.

---

## 📦 Módulos do Ecossistema Integrado (9 Recursos Plug-and-Play)

### 🔹 PRINCIPAL (Operação Diária)
1. **🎛️ Dashboard Central:** Visão executiva em tempo real com cards de KPIs reais (Faturamento, Leads, Pedidos e Estoque), gráfico vertical do Pipeline de CRM em Tailwind e lista consolidada de Atividades Recentes.
2. **👥 CRM e Cadastro:** Gestão ativa de leads com busca instantânea, score visual de confiabilidade do cliente e badge roxa indicando novas oportunidades.
3. **🛒 Vendas e PDV:** Catálogo interativo de itens, carrinho de compras ágil e modal dinâmico para cadastro rápido de novos produtos de simulação.
4. **📦 Estoque Avançado:** Inventário detalhado, tabelas de preço de custo e venda, cálculo automático de margens de lucro, alertas de estoque crítico e ajuste rápido de entradas/saídas manuais.

### 🔹 GESTÃO (Controles e Processos)
5. **💰 Financeiro & Fiado Inteligente:** Painel com controle de contas a receber e régua de cobrança automática com gerador de avisos amigáveis em 1 clique para WhatsApp.
6. **📅 Projetos (Kanban):** Quadro visual de tarefas interativo dividido em colunas (A Fazer, Em Progresso, Concluído) com priorização dinâmica e ordenamento rápido.
7. **👥 Recursos Humanos (RH):** Cadastro de funcionários, monitoramento do valor total da folha salarial e terminal simulado de registro de ponto eletrônico coletivo com logs instantâneos.
8. **🛒 Compras & Reposição:** Central para emissão de ordens de compras a fornecedores e robô de reposição automática de insumos com base no estoque crítico.

### 🔹 SISTEMA (Inteligência e Configuração)
9. **🤖 IA Gemini Insights:** Assistente analítico integrado que consome as bases consolidadas de estoque, faturamento e CRM para oferecer diagnósticos estratégicos instantâneos em um terminal interativo.
10. **⚙️ Config / Disjuntores:** Painel administrativo global para simulação comercial instantânea, ligando e desligando qualquer um dos módulos do sistema sem quebrar a aplicação.

---

## 🛠️ Stack Tecnológica

* **Interface & Framework:** React 18, TypeScript (strict mode) e Vite.
* **Estilização:** Tailwind CSS v4 (compilador PostCSS) e Lucide React para iconografia premium.
* **Gerenciamento de Estado:** Zustand (para stores leves, isolados e persistidos).
* **Banco de Dados & Autenticação:** Supabase (Integração modularizada e PostgreSQL).

---

## 📦 Inicialização Rápida (Desenvolvimento)

1. Certifique-se de ter o **Node.js** instalado.
2. Na pasta raiz do projeto, instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor local de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Abra o endereço no navegador (geralmente `http://localhost:5173`) e teste a alternância em tempo real dos disjuntores!