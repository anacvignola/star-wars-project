# StarWars Explorer (Demo)

Pequeno projeto demo com React + TypeScript + Tailwind + React Hook Form + Zod.
Inclui um sistema simples de registro/login client-side (localStorage) e uma dashboard que consome a API pública do Star Wars (https://swapi.dev).

## Scripts

- `yarn dev` — roda em modo de desenvolvimento (Vite)
- `yarn build` — build de produção
- `yarn preview` — preview do build

## Como rodar localmente

1. Tenha Node >= 18 e Yarn instalados.
2. `yarn` — instala dependências
3. `yarn dev` — abre o app em http://localhost:5173

## Produção

O build é padrão Vite. Para deploy em um serviço estático:
1. `yarn build`
2. Copie a pasta `dist/` para seu provedor (Netlify, Vercel, S3 + CloudFront, etc.)
> Observação: Autenticação aqui é somente demonstrativa (localStorage). Para produção, providencie um backend seguro.

## Estrutura

- `src/` — código fonte (componentes, páginas, libs)
- `public/` — assets públicos (logo)
- `package.json`, `vite.config.ts`, `tailwind.config.cjs`, etc.

## Notas de boas práticas aplicadas

- Projeto em TypeScript com tipagens simples.
- Componentização limpa.
- Formulários com react-hook-form + zod para validação.
- Chamadas HTTP via axios em `src/lib/api`.
- Responsividade via Tailwind.
- Código preparado para ser estendido com autenticação real e testes.

