# FinSight Web

React dashboard for **FinSight**, a personal finance tracker: log income and expenses, filter and search transactions, and see spending by category, payment method and month, with a savings-based health score.

**Live demo:** https://finsight-web-26f3.onrender.com/ (read-only, with a year of sample data; the server sleeps when idle, so the first load can take up to a minute)

Backend: [FinSight-Server](https://github.com/arul17gupta/FinSight-Server) (Spring Boot + PostgreSQL)

## Stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS 4 · shadcn/ui · React Router 7 · TanStack Query 5 · Redux Toolkit · React Hook Form + Zod · Recharts · axios · Vitest · Playwright

## Features

- Add, edit and delete transactions with validated forms and a confirm step for deletes (hidden on the read-only demo)
- Search and filter by type and category; filters survive moving between pages
- Analytics: totals, spending by category, payment-method split, 6-month income vs expense trend
- Financial health score and spending tips (rule-based, from savings rate and top category)
- Wake-up screen while the free-tier server starts, toasts for every save, page-level error boundary, 404 page

## Run locally

```bash
pnpm install
pnpm dev          # expects the API at http://localhost:8080/api unless VITE_API_BASE_URL is set
```

| Script                              | What it does                                                                                                                                  |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm build`                        | Type-check and build to `dist/`                                                                                                               |
| `pnpm lint`                         | ESLint, zero warnings allowed                                                                                                                 |
| `pnpm format` / `pnpm format:check` | Prettier with the Tailwind class sorter                                                                                                       |
| `pnpm test`                         | Vitest unit tests (formatters, Zod schema, filters, Redux slice)                                                                              |
| `pnpm test:e2e`                     | Playwright tests in the installed Microsoft Edge (start the server first, with `FINSIGHT_DEMO_SEED=true` and `FINSIGHT_DEMO_READ_ONLY=false`) |

## Project structure

```
src/
  @types/                 global ambient types: Transactions, Analytics, AppConfig
  components/
    ui/                   generated shadcn primitives (not edited)
    shared/               page header, stat card, empty/error states, toasts, confirm dialog, wake-up gate
    layout/               app shell: sidebar, mobile drawer, demo banner
    transactions/         form + Zod schema, filters, list, summary, hooks
    analytics/            charts, summary cards, health score card
  hooks/                  app-wide hooks (useReadOnly)
  pages/                  thin route pages, lazy-loaded
  redux/                  store, typed hooks, slices for alerts and filters (client state only)
  router/                 route table (createBrowserRouter)
  utils/
    api/                  axios client, typed get/create/update/delete wrappers, query client
      queries/            TanStack Query hooks with key factories
      mutations/          mutation hooks that refresh the list and analytics after a write
    constants/            routes, categories, payment methods
    helpers/              formatINR, formatDate, lazyWithRetry
tests/                    Playwright specs
```

Server data lives in TanStack Query; Redux holds only UI state. Charts load only on the Analytics page, so the dashboard doesn't download them.

## Roadmap

- Sign-in with JWT, roles and per-user data (next)
- Budgets per category with alerts
- LLM-generated monthly summaries and natural-language questions about spending
