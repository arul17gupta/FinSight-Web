# FinSight Web

React dashboard for **FinSight**, a personal finance tracker: log income and expenses, filter and search transactions, and see spending by category, payment method and month, with a savings-based health score.

**Live demo:** https://finsight-web-26f3.onrender.com/ (click **Explore the demo** on the sign-in page for a read-only account with a year of sample data, no sign-up needed; the server sleeps when idle, so the first load can take up to a minute)

Backend: [FinSight-Server](https://github.com/arul17gupta/FinSight-Server) (Spring Boot + PostgreSQL)

## Stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS 4 · shadcn/ui · React Router 7 · TanStack Query 5 · Redux Toolkit · React Hook Form + Zod · Recharts · axios · Vitest · Playwright

## Features

- Sign up and sign in (JWT), with every account's transactions kept private to it
- One-click recruiter demo: a shared read-only account with sample data, no sign-up
- Roles shown through permission flags: users edit their own data, the demo account only reads, admins also see a Users page
- Add, edit and delete transactions with validated forms and a confirm step for deletes (hidden in the demo)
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
| `pnpm test`                         | Vitest unit tests (formatters, Zod schemas, filters, Redux slices, session expiry)                                                            |
| `pnpm test:e2e`                     | Playwright tests in the installed Microsoft Edge: sign-in, sign-up, guards, recruiter demo, navigation, transactions (start the server first) |

## Project structure

```
src/
  @types/                 global ambient types: Transactions, Analytics, Auth
  components/
    ui/                   generated shadcn primitives (not edited)
    shared/               page header, stat card, empty/error states, toasts, confirm dialog, wake-up gate
    auth/                 sign-in and sign-up forms + Zod schemas, recruiter demo card, auth page frame
    admin/                users table
    layout/               root layout (wake-up gate, alerts), app shell: sidebar, drawer, user menu, demo banner
    transactions/         form + Zod schema, filters, list, summary, hooks
    analytics/            charts, summary cards, health score card
  hooks/                  app-wide hooks (usePermissions, useReadOnly, useSignOut)
  pages/                  thin route pages, lazy-loaded
  redux/                  store, typed hooks, slices for session, alerts and filters (client state only)
  router/                 route table and guards (signed-in only, guests only, permission)
  utils/
    api/                  axios client, typed get/create/update/delete wrappers, query client
      queries/            TanStack Query hooks with key factories
      mutations/          mutation hooks that refresh the list and analytics after a write
    constants/            routes, categories, payment methods
    helpers/              formatINR, formatDate, lazyWithRetry
tests/                    Playwright specs
```

Server data lives in TanStack Query; Redux holds only UI state and the session. The session token is kept in localStorage (the web app and API sit on different onrender.com sites, so a cookie would be blocked) and sent as a Bearer header; a 401 signs the user out. Charts load only on the Analytics page, so the dashboard doesn't download them.

## Roadmap

- Budgets per category with alerts
- LLM-generated monthly summaries and natural-language questions about spending
