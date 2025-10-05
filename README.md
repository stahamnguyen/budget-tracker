# Budget Tracker

A modern, full-featured budget tracking application built with React, TypeScript, and Tailwind CSS.

## Features

### Core Functionality

- **Budget Entry Management**: Create, read, update, and delete budget entries
- **Advanced Filtering**: Filter by description, category, and date range
- **Table Features**: Sortable columns, pagination (5/10/20/50 entries per page)
- **Real-time Calculations**: Automatic total budget calculation
- **Data Persistence**: All data stored in browser localStorage

### User Experience

- **Internationalization**: Full support for English and Finnish (Suomi)
- **Dark Mode**: Toggle between light and dark themes
- **Currency Support**: Switch between EUR (€) and USD ($)
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Accessibility**: WCAG AA compliant color contrast ratios
- **Toast Notifications**: User feedback for all actions

## Tech Stack

### Core

- **React 19** - UI library
- **TypeScript 5** - Type safety
- **Vite 7** - Build tool and dev server

### Routing & State

- **TanStack Router** - File-based routing
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Styling & UI

- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library
- **Sonner** - Toast notifications

### Internationalization

- **i18next** - Translation framework
- **react-i18next** - React integration

### Utilities

- **nanoid** - ID generation
- **date-fns** - Date manipulation
- **clsx** - Class name utilities
- **tailwind-merge** - Tailwind class merging

## Prerequisites

- **Node.js**: Version 20.19+ or 22.12+ (required by Vite 7)
- **npm**: Version 9+ (comes with Node.js)

## Installation

1. Clone or extract the project:

```bash
cd budget-tracker
```

2. Install dependencies:

```bash
npm install
```

## Available Scripts

### Development

```bash
npm run dev
```

Starts the development server at `http://localhost:5173`

### Build

```bash
npm run build
```

Builds the app for production to the `dist` folder

### Preview

```bash
npm run preview
```

Preview the production build locally

### Lint

```bash
npm run lint
```

Run ESLint to check code quality

## Project Structure

```
budget-tracker/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # Reusable UI components
│   │   │   ├── button/     # Button component with configs
│   │   │   ├── form/       # Form components with hooks
│   │   │   ├── input/      # Input component with types
│   │   │   ├── label/      # Label component with variants
│   │   │   ├── sonner/     # Toast component with types
│   │   │   ├── alert-dialog.tsx
│   │   │   ├── card.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── popover.tsx
│   │   │   ├── select.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── switch.tsx
│   │   │   └── table.tsx
│   │   ├── BudgetEntryDialog/  # Unified add/edit dialog
│   │   │   ├── BudgetEntryDialog.tsx
│   │   │   ├── BudgetEntryDialog.view.tsx
│   │   │   └── index.ts
│   │   ├── BudgetEntryTable/   # Table with components
│   │   │   ├── BudgetEntryTable.tsx
│   │   │   ├── BudgetEntryTable.view.tsx
│   │   │   ├── BudgetEntryTable.components.tsx
│   │   │   └── index.ts
│   │   ├── BudgetEntryFilters.tsx
│   │   ├── BudgetEntryForm.tsx
│   │   └── Sidebar.tsx
│   ├── pages/              # Page components
│   │   ├── BudgetPage.tsx
│   │   └── SettingsPage.tsx
│   ├── routes/             # TanStack Router routes
│   │   ├── __root.tsx
│   │   ├── index.tsx
│   │   ├── budget.tsx
│   │   └── settings.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useBudgetEntries.ts
│   │   └── useSettings.ts
│   ├── lib/                # Library utilities
│   │   ├── notification.ts # Toast notification helpers
│   │   └── utils.ts        # General utilities (cn)
│   ├── utils/              # Domain utilities
│   │   ├── currency.ts
│   │   └── localStorage.ts
│   ├── constants/          # App constants
│   │   ├── categories.ts
│   │   └── defaults.ts
│   ├── locales/           # Translation files
│   │   ├── en/
│   │   │   └── translation.json
│   │   └── fi/
│   │       └── translation.json
│   ├── types/             # TypeScript type definitions
│   │   ├── budget.ts
│   │   └── result.ts
│   ├── i18n.ts           # i18next configuration
│   ├── main.tsx          # App entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── package.json         # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
└── tailwind.config.js  # Tailwind configuration
```

## Key Components

### BudgetPage

Main page displaying the budget tracker with:

- Total budget summary card
- Filterable and sortable table with pagination
- Add/Edit entry dialog

### BudgetEntryDialog

Unified dialog component for adding and editing budget entries:

- Mode-based rendering (add/edit)
- Description input (max 250 characters with counter)
- Amount input (numeric validation, max 1,000,000)
- Payment source selector (Card/Cash)
- Category dropdown (20 translated categories)
- Form validation with Zod
- Invalid key prevention (e, E, +, -)

### BudgetEntryTable

Table displaying budget entries with:

- Sortable columns (Description, Created At)
- Pagination controls (5/10/20/50 per page)
- Edit and delete actions per row
- Responsive layout (hides columns on mobile)
- Total amount calculation
- Empty states

### BudgetEntryFilters

Filter panel with:

- Description text search (max 250 characters)
- Multi-select category filter
- Date range filter (from/to)
- Apply and clear actions

### SettingsPage

Settings panel with:

- Dark mode toggle
- Currency selector (EUR/USD)
- Language selector (English/Suomi)

## Budget Categories

The app includes 20 predefined categories (fully translated in English and Finnish):

- Food & Beverage / Ruoka ja juoma
- Transportation / Liikenne
- Housing / Asuminen
- Utilities / Apuohjelmat
- Healthcare / Terveydenhuolto
- Entertainment / Viihde
- Shopping / Ostokset
- Education / Koulutus
- Insurance / Vakuutus
- Savings / Säästöt
- Debt Payment / Velan maksu
- Travel / Matkailu
- Fitness & Sports / Kuntoilu ja urheilu
- Personal Care / Henkilökohtainen hoito
- Gifts & Donations / Lahjat ja lahjoitukset
- Pet Care / Lemmikkien hoito
- Home Maintenance / Kodin ylläpito
- Subscriptions / Tilaukset
- Business Expenses / Liiketoiminnan kulut
- Other / Muu

## Accessibility

All colors meet WCAG AA standards:

- **Normal text**: 4.5:1 contrast ratio
- **Large text**: 3:1 contrast ratio
- **UI components**: 3:1 contrast ratio

## Troubleshooting

### Node.js Version Error

If you see "Vite requires Node.js version 20.19+ or 22.12+":

```bash
# Check your Node.js version
node --version

# Upgrade Node.js using nvm (recommended)
nvm install 20.19.0
nvm use 20.19.0

# Or download from https://nodejs.org
```

### Port Already in Use

If port 5173 is occupied:

```bash
# Vite will automatically try the next available port
# Or specify a custom port:
npm run dev -- --port 3000
```
