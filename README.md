# Finance Dashboard

Um dashboard financeiro interativo e responsivo construído com **React**, **TypeScript**, **Recharts** e **Tailwind CSS**. Acompanhe suas receitas, despesas, investimentos e transações com uma interface moderna e intuitiva.

![Finance Dashboard](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-blue) ![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Funcionalidades

- **📊 Gráficos Interativos**: Visualize receitas vs despesas com gráficos de barras responsivos
- **💰 Resumo Financeiro**: Cards com saldo total, receita, despesa e portfólio com indicadores de tendência
- **📈 Portfólio de Investimentos**: Acompanhe seus investimentos com ganhos/perdas em tempo real
- **🏷️ Categorização de Transações**: Organize transações por categoria com ícones visuais
- **🔍 Busca de Transações**: Filtro rápido por descrição ou categoria
- **🌓 Modo Claro/Escuro**: Alternância suave entre temas com cores otimizadas
- **📱 Design Responsivo**: Interface adaptada para desktop, tablet e mobile
- **⚡ Performance**: Construído com Vite para desenvolvimento rápido e build otimizado

## 🎨 Design

O dashboard segue a filosofia de **Minimalismo Moderno com Ênfase em Dados**, garantindo que as informações financeiras sejam o protagonista. A tipografia estratégica utiliza:

- **Poppins** para títulos (display e headings)
- **Inter** para corpo de texto
- **IBM Plex Mono** para valores numéricos

A paleta de cores neutra com acentos azuis profundos transmite confiança e profissionalismo, enquanto o modo escuro oferece conforto visual para uso prolongado.

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+ ou superior
- pnpm 10+ (recomendado) ou npm/yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/yourusername/finance-dashboard.git
cd finance-dashboard

# Instale as dependências
pnpm install
# ou
npm install
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
pnpm dev
# ou
npm run dev
```

O dashboard estará disponível em `http://localhost:3000`

### Build para Produção

```bash
# Crie o build otimizado
pnpm build
# ou
npm run build

# Visualize o build localmente
pnpm preview
# ou
npm run preview
```

## 📁 Estrutura do Projeto

```
finance-dashboard/
├── client/
│   ├── public/                 # Arquivos estáticos
│   ├── src/
│   │   ├── components/         # Componentes React reutilizáveis
│   │   │   ├── Header.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── IncomeExpenseChart.tsx
│   │   │   ├── CategoryChart.tsx
│   │   │   ├── InvestmentTable.tsx
│   │   │   └── TransactionTable.tsx
│   │   ├── contexts/           # React Contexts (ThemeContext)
│   │   ├── hooks/              # Custom React hooks
│   │   ├── lib/
│   │   │   ├── mockData.ts     # Dados simulados
│   │   │   ├── formatters.ts   # Utilitários de formatação
│   │   │   └── utils.ts
│   │   ├── pages/              # Páginas da aplicação
│   │   │   └── Home.tsx
│   │   ├── types/              # Tipos TypeScript
│   │   │   └── finance.ts
│   │   ├── App.tsx             # Componente raiz
│   │   ├── main.tsx            # Ponto de entrada
│   │   └── index.css           # Estilos globais com Tailwind
│   └── index.html
├── vite.config.ts              # Configuração do Vite
├── tsconfig.json               # Configuração do TypeScript
├── tailwind.config.js          # Configuração do Tailwind CSS
├── postcss.config.js           # Configuração do PostCSS
├── package.json
└── README.md
```

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19** - Biblioteca UI
- **TypeScript 5.6** - Tipagem estática
- **Tailwind CSS 4** - Utility-first CSS
- **Recharts 2** - Gráficos interativos
- **Lucide React** - Ícones SVG
- **shadcn/ui** - Componentes UI reutilizáveis
- **Wouter** - Roteamento leve
- **Framer Motion** - Animações

### Build & Development
- **Vite 7** - Build tool e dev server
- **Prettier** - Code formatter

## 📊 Dados Simulados

O dashboard inclui dados simulados para demonstração:

- **10 Transações** com categorias variadas
- **6 Meses** de histórico de receitas e despesas
- **5 Investimentos** com ganhos/perdas simulados
- **Categorias**: Salário, Freelance, Investimento, Alimentação, Transporte, Utilidades, Entretenimento, Saúde, Compras

Para integrar dados reais, modifique o arquivo `client/src/lib/mockData.ts` ou implemente uma API backend.

## 🎯 Próximos Passos

Para expandir o dashboard, considere:

1. **Backend Integration**: Conecte a um servidor Node.js/Express para persistência de dados
2. **Banco de Dados**: Implemente PostgreSQL ou MongoDB para armazenar transações
3. **Autenticação**: Adicione login com JWT ou OAuth
4. **Exportação**: Implemente exportação de dados em CSV/PDF
5. **Notificações**: Adicione alertas para limites de despesas
6. **Gráficos Avançados**: Inclua análises preditivas e comparações temporais

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev          # Inicia o servidor de desenvolvimento

# Build
pnpm build        # Cria o build para produção
pnpm preview      # Visualiza o build localmente

# Qualidade
pnpm check        # Verifica tipos TypeScript
pnpm format       # Formata código com Prettier
```

## 📝 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto (opcional):

```env
VITE_API_URL=http://localhost:3001
```

### Customização de Cores

As cores do dashboard podem ser customizadas no arquivo `client/src/index.css`:

```css
:root {
  --primary: oklch(0.35 0.15 258);
  --success: oklch(0.6 0.15 142);
  --warning: oklch(0.75 0.15 70);
  /* ... mais cores */
}
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- [Recharts](https://recharts.org/) - Gráficos React
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI
- [Lucide Icons](https://lucide.dev/) - Ícones SVG

## 📞 Suporte

Se encontrar algum problema ou tiver sugestões, abra uma [issue](https://github.com/yourusername/finance-dashboard/issues) no GitHub.

---

**Desenvolvido com ❤️ usando React e Tailwind CSS**
