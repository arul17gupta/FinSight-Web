# FinSight Web

React dashboard for **FinSight**, a personal finance tracker: log income and expenses, filter and search transactions, and see spending by category, payment method and month, with a savings-based health score.

**Live demo:** https://finsight-web-26f3.onrender.com/ (read-only, with a year of sample data; the server sleeps when idle, so the first load can take up to a minute)

Backend: [FinSight-Server](https://github.com/arul17gupta/FinSight-Server) (Spring Boot + PostgreSQL)

## Stack
React 19 · TypeScript · Vite · Tailwind CSS 4 · shadcn/ui · React Hook Form + Zod · Recharts · axios

## Features
- Add, edit and delete transactions with validated forms (disabled on the read-only demo)
- Search and filter by type and category
- Analytics: totals, spending by category, payment-method split, 6-month income vs expense trend
- Financial health score and spending tips (rule-based, from savings rate and top category)

## Run locally
```bash
pnpm install
# point at a local server (default) or set VITE_API_BASE_URL
pnpm dev
```
The app expects the API at `http://localhost:8080/api` unless `VITE_API_BASE_URL` is set.

## Project structure
```
src/
  components/ui/      shadcn components
  features/
    analytics/        analytics API calls and chart components
    transactions/     transaction API calls, form, list, Zod schema
  lib/                axios client, app config hook, utils
  pages/              Home, Transactions, Analytics
```

## Roadmap
- Sign-in with JWT and per-user data
- LLM-generated monthly summaries and natural-language questions about spending
- Routing, TanStack Query and Playwright tests
