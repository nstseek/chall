# Coruscant Bank Frontend

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Mantine](https://img.shields.io/badge/Mantine-7-339AF0?logo=mantine&logoColor=white)](https://mantine.dev/)
[![React Query](https://img.shields.io/badge/React_Query-5-FF4154?logo=reactquery&logoColor=white)](https://tanstack.com/query)

A responsive administrative interface for managing high-net-worth client transactions across a multi-planet financial system. Browse planet summaries, drill into per-planet transaction details, view real-time currency exchange rates, and take bulk actions on in-progress transactions — all in a clean, mobile-friendly UI.

---

## Features

- **Planets summary** — paginated table of all planets with live search by name, terrain filter, and climate filter
- **Planet detail** — full transaction list for a selected planet with per-row amounts displayed in both GCS and ICS according to a live exchange rate
- **Currency filter** — custom-built filter control (no UI library) to narrow transactions to GCS, ICS, or both
- **Transaction totals** — running foot totals for each currency, automatically recalculated as filters change
- **Block transactions** — one-click bulk action to move all `inProgress` transactions for a planet to `blocked`
- **Real-time exchange rate** — fetched on every detail page load and applied to every transaction row
- **Responsive layout** — adapts from mobile to desktop; header controls stack on small screens

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone <repo-url>
cd coruscant-bank-frontend
npm install
```

### Running Locally

```bash
npm start
```

The dev server starts at `http://localhost:3000`. All API requests are intercepted by a MirageJS mock server bundled into the app, so no external backend is required.

### Building for Production

```bash
npm run build
```

The production bundle is output to `build/`.

### Running Tests

```bash
npm test
```

---

## Architecture

### Project Structure

```
src/
├── api/
│   └── client.ts                       # Configured Axios instance
├── components/
│   ├── AppHeader/                       # Global navigation header
│   ├── CustomFilterPopup/               # Custom currency filter control (no UI lib)
│   │   └── components/
│   │       ├── CustomFilterPopupButton.tsx
│   │       └── CustomFilterPopupList.tsx
│   └── DataTable/                       # Generic table wrapper with loading/error/empty states
│       └── components/
│           ├── DataTableEmpty.tsx
│           ├── DataTableError.tsx
│           └── DataTableLoading.tsx
├── hooks/
│   ├── useBlockTransactions.ts          # Bulk-block inProgress transactions for a planet
│   ├── useCurrencyConversion.ts         # Convert amounts between GCS and ICS
│   ├── usePlanetFilterOptions.ts        # Derive terrain/climate filter options from planet list
│   ├── usePlanetSearch.ts               # Filter planets by name, terrain, and climate
│   ├── useTransactionFilter.ts          # Filter transactions by currency
│   └── useTransactionTotals.ts          # Compute per-currency totals for visible transactions
├── mockData/
│   ├── planets.ts
│   ├── transactions.ts
│   └── users.ts
├── pages/
│   ├── PlanetsSummary/                  # Summary page — planet list with filters
│   │   └── components/
│   │       ├── PlanetsHeader/           # Search + terrain/climate filter controls
│   │       └── PlanetsTable/            # Planet rows with navigation links
│   ├── PlanetDetail/                    # Detail page — transactions for one planet
│   │   └── components/
│   │       ├── PlanetHeader/            # Planet metadata + block-transactions button
│   │       └── TransactionsTable/       # Transaction rows, currency filter, totals footer
│   └── NotFound.tsx
├── queries/
│   ├── exchangeRate/                    # useGetExchangeRate
│   ├── planets/                         # useGetPlanets, useGetPlanet
│   ├── transactions/                    # useGetTransactions, useGetTransactionsByPlanet,
│   │                                    # useGetTransactionsByUser(s), useUpdateTransactionsBatch
│   └── users/                           # useGetUsers, useGetUser, useGetUsersByPlanet
├── utils/
│   └── formatters.ts                    # Currency and number formatting helpers
├── server.ts                            # MirageJS mock API server
└── App.tsx                              # Route definitions
```

### Design Decisions

**Feature-scoped components.** Each page owns its sub-components. Only genuinely reusable pieces (`AppHeader`, `CustomFilterPopup`, `DataTable`) live in the top-level `components/` folder, keeping shared namespaces clean.

**Query/hook separation.** Raw React Query hooks live in `queries/` and handle data fetching, caching, and key management. Derived business logic — filtering, totalling, conversion — lives in `hooks/` as plain hooks that consume query data. This keeps each layer focused and independently testable.

**Custom filter control.** The currency filter is intentionally built without any UI component library to demonstrate HTML/CSS fundamentals. It lives in `CustomFilterPopup/` and can be dropped into any context.

**MirageJS mock server.** All API endpoints are intercepted at the network layer by MirageJS, so the app runs fully offline. The mock server is defined in `server.ts` and is not modified as part of the application logic.

**Decimal.js for precision arithmetic.** Financial calculations use `Decimal.js` to avoid floating-point rounding errors when converting between currencies and summing transaction totals.

---

## API Reference

The app consumes a REST API with the following endpoints. In development, all requests are handled by the MirageJS mock server.

### Planets

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| GET    | `/api/planets`     | List all planets    |
| GET    | `/api/planets/:id` | Get a single planet |

### Users

| Method | Endpoint                      | Description                    |
| ------ | ----------------------------- | ------------------------------ |
| GET    | `/api/users`                  | List all users                 |
| GET    | `/api/users/:id`              | Get a single user              |
| GET    | `/api/users/planet/:planetId` | List users by homeworld planet |

### Transactions

| Method | Endpoint                           | Description                          |
| ------ | ---------------------------------- | ------------------------------------ |
| GET    | `/api/transactions`                | List all transactions                |
| GET    | `/api/transactions/:id`            | Get a single transaction             |
| GET    | `/api/transactions/user/:userId`   | List transactions for one user       |
| GET    | `/api/transactions/users/:userIds` | List transactions for multiple users |
| PUT    | `/api/transactions/update-batch`   | Bulk-update a set of transactions    |

### Exchange Rate

| Method | Endpoint             | Description                                     |
| ------ | -------------------- | ----------------------------------------------- |
| GET    | `/api/exchange-rate` | Current GCS/ICS rate (`rate`: ICS value in GCS) |

---

## Data Model

| Entity       | Key fields                                                                        |
| ------------ | --------------------------------------------------------------------------------- |
| Planet       | `id`, `name`, `climate`, `terrain`, `population`, `residents` (array of user IDs) |
| User         | `id`, `name`, `homeworld` (planet ID)                                             |
| Transaction  | `id`, `user` (user ID), `amount`, `currency` (`GCS`\|`ICS`), `date`, `status`     |
| ExchangeRate | `rate` — how many GCS equal 1 ICS                                                 |

Transaction `status` values: `inProgress`, `completed`, `blocked`.

---

## Technology Stack

| Layer        | Technology                       | Purpose                                                    |
| ------------ | -------------------------------- | ---------------------------------------------------------- |
| Framework    | **React 18** + **TypeScript**    | UI components with full type safety                        |
| Routing      | **React Router 6**               | Client-side SPA routing                                    |
| UI Library   | **Mantine 7**                    | Component library, theming, responsive layout              |
| Server State | **TanStack React Query 5**       | Data fetching, caching, and cache invalidation             |
| HTTP Client  | **Axios**                        | Typed API calls with interceptors                          |
| Mock API     | **MirageJS**                     | In-browser REST API mock for development                   |
| Styling      | **Styled Components + Tailwind** | CSS-in-JS for component styles, utility classes for layout |
| Arithmetic   | **Decimal.js**                   | Precision currency calculations                            |
| Formatting   | **Numeral.js**                   | Human-readable number and currency display                 |

---

## Scripts

| Command         | Description                               |
| --------------- | ----------------------------------------- |
| `npm start`     | Start the development server on port 3000 |
| `npm run build` | Build the production bundle               |
| `npm test`      | Run the test suite in watch mode          |
| `npm run eject` | Eject from Create React App               |
