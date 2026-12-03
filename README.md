# QuerySense AI — Customer Query Classification Dashboard

Frontend admin dashboard prototype for **QuerySense AI**, a customer query classification and support ticket triage interface.

## Features

- **Operations Overview**: KPI summary cards, Query Category Distribution and Ticket Status Overview donut charts, Quick Actions, and Recent Tickets.
- **Ticket Management & Review**: Search by ticket ID or subject, filter by category/status, and review or override classifications while keeping the original predicted category distinct.
- **Query Submission & Tracking**: Required-field validation, loading/error/retry states, ticket confirmation result, and **My Tickets** queue.
- **Analytics & Category Management**: Category breakdown bars, weekly throughput line chart, and predefined 5-category taxonomy (`Billing`, `Technical Support`, `Account Management`, `Product Information`, `Service Related`).

## Tech Stack

- React + Vite + TypeScript + TanStack Router / Start
- Tailwind CSS + shadcn/ui + Lucide React + Recharts
- Vitest + Testing Library

## Local Development

```sh
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build client and SSR output
- `npm test` — Run the Vitest test suite
- `npm run lint` — Run ESLint checks
