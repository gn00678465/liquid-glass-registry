# Liquid Glass Registry

此專案為練習與測試 shadcn registry，請勿使用於生產專案

## Getting Started

To run this application:

```bash
pnpm install
pnpm start
```

## Building For Production

To build this application for production:

```bash
pnpm build
```

## Building For Registry

```bash
pnpm registry:build
```

## Testing

This project uses [Vitest](https://vitest.dev/) for testing. You can run the tests with:

```bash
pnpm test
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.


## Linting & Formatting


This project uses [eslint](https://eslint.org/) and [prettier](https://prettier.io/) for linting and formatting. Eslint is configured using [tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint). The following scripts are available:

```bash
pnpm lint
pnpm format
pnpm check
```


## Shadcn

Add components using the latest version of [Shadcn](https://ui.shadcn.com/).

```bash
pnpx shadcn@latest add button
```