# Pohlmann Automotiva

Website institucional desenvolvido com Next.js App Router, React, TypeScript e Tailwind CSS v4.

## Requisitos

- Node.js 20.9 ou superior
- pnpm 12.25.1

## Desenvolvimento

```bash
npm ci
npm dev
```

## Validação

```bash
npm lint
npm typecheck
npm format:check
```

## Convenção CSS

Use kebab-case nas classes CSS do projeto, como `site-header` e `button-primary`, tanto nos seletores quanto no JSX.

## Build estático

```bash
npm build
```

Com `output: "export"`, o Next.js gera o site estático em `out/`. O diretório pode ser servido por uma hospedagem estática compatível.
