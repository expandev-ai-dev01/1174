# Sistema Financeiro Expandev

Sistema financeiro para gestão de CP (Crédito Pessoal) e CDC (Crédito Direto ao Consumidor).

## Tecnologias

- React 19.2.0
- TypeScript 5.9.3
- Vite 5.4.11
- TailwindCSS 4.1.14
- React Router DOM 7.9.3
- TanStack Query 5.90.2
- Zustand 5.0.8
- React Hook Form 7.63.0
- Zod 4.1.11

## Estrutura do Projeto

```
src/
├── app/                    # Configuração da aplicação
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Componente raiz
│   ├── router.tsx         # Configuração de rotas
│   └── providers.tsx      # Providers globais
├── core/                   # Componentes e lógica compartilhada
│   ├── components/        # Componentes UI reutilizáveis
│   ├── contexts/          # Contextos globais
│   ├── lib/              # Configurações de bibliotecas
│   └── utils/            # Utilitários
├── domain/                # Domínios de negócio
├── pages/                 # Páginas da aplicação
│   └── layouts/          # Layouts compartilhados
└── assets/               # Assets estáticos
```

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:3001`

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Variáveis de Ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```
VITE_API_URL=http://localhost:3000
VITE_API_VERSION=v1
VITE_API_TIMEOUT=30000
```

## Funcionalidades Principais

- Dashboard analítico com indicadores em tempo real
- Gestão de clientes e carteira
- Controle de vendas e parcelas
- Sistema de cobrança
- Relatórios financeiros
- Renegociação de dívidas
- Interface responsiva para mobile

## Arquitetura

O projeto segue uma arquitetura modular baseada em domínios:

- **Core**: Componentes e lógica compartilhada
- **Domain**: Módulos de negócio isolados
- **Pages**: Componentes de página que orquestram domínios

## Padrões de Código

- TypeScript estrito
- Componentes funcionais com hooks
- Separação de responsabilidades
- Documentação JSDoc
- Nomenclatura consistente

## Licença

Proprietary - Expandev