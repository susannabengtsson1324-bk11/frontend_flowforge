# FlowForge

FlowForge is a React and Vite frontend for exploring time value of money, capital allocation, cash flows, gold-backed currency values, and investment scenarios.

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript/JSX
- Lucide React
- Recharts and other financial UI libraries

## Requirements

- Node.js 18 or later
- npm

## Installation

From the project root:

```bash
npm install
```

## Development

Start the Vite development server:

```bash
npm run dev
```

Open the URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Available Commands

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Check for lint errors
npm run lint:fix  # Automatically fix lint errors
npm run typecheck # Check JavaScript configuration and types
```

## Project Structure

```text
frontend_flowforge/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ public/
└─ src/
   ├─ app.jsx
   ├─ main.jsx
   ├─ index.css
   ├─ lib/
   │  └─ finance.js
   ├─ mockUser.js
   └─ components/
      ├─ AuthLayout.jsx
      ├─ CapitalStudio.jsx
      ├─ CashFlowTimeline.jsx
      ├─ GoldCurrencyStrip.jsx
      ├─ HeroHeader.jsx
      └─ GoogleIcon.jsx
```

## Main Features

- Sign-in screen with email/password fields
- Google sign-in button presentation
- Investment scenario hero header
- Net present value and effective annual rate display
- Gold currency conversion strip
- Cash-flow timeline
- Capital and withdrawal analysis tools
- Theme, accent, and typography controls
- Reusable data tables and UI components

## Configuration

Tailwind scans the following files:

```js
content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"]
```

Financial utilities are located in:

```text
src/lib/finance.js
```

Components should use relative imports, for example:

```jsx
import { fmtPct, fmtCurrency } from "../lib/finance.js";
```

## Production Build

Create a production build:

```bash
npm run build
```

Preview the build locally:

```bash
npm run preview
```

## Base44 Integration

If this repository is connected to Base44, install and authenticate the Base44 CLI:

```bash
npm install -g base44@latest
base44 login
base44 link
```

Use the Base44 workflow only when backend services or publishing through Base44 are required. For frontend-only development, use:

```bash
npm run dev
```

## Troubleshooting

If Vite reports an import error:

1. Check that the file exists.
2. Check filename capitalization.
3. Use a relative import path.
4. Restart the development server.

Example:

```jsx
import HeroHeader from "./components/HeroHeader.jsx";
```

Stop the development server with `Ctrl+C`.