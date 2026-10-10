# FlowForge

FlowForge is a React and Vite frontend for exploring time value of money, capital allocation, loans, cash flows, gold-backed currency values, and investment scenarios.

It is a frontend only. There is no backend yet, and sign-in is a mock (see [Authentication](#authentication-mock)).

## Tech Stack

- React 19 and React Router
- Vite 8
- Tailwind CSS 3 plus plain CSS in `src/index.css`
- Radix UI primitives
- Recharts, Lucide React and Sonner

## Requirements

- Node.js 20.19 or later (22.12 or later also works)
- npm

## Installation

From the project root:

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the URL shown in the terminal, usually `http://localhost:5173`.

## Available Commands

```bash
npm run dev       # Start the development server
npm run build     # Create a production build in dist/
npm run preview   # Preview the production build
npm test          # Run the unit tests (node --test)
```

There is no linter or type checker configured.

## Project Structure

```text
frontend_flowforge/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ public/
└─ src/
   ├─ app.jsx          # App shell, state and page routing
   ├─ main.jsx
   ├─ index.css
   ├─ assets/
   ├─ pages/           # LogIn, Register, ForgotPassword, ResetPassword, PageNotFound
   ├─ components/      # Capital Studio, loan workbench, cards, sidebar parts
   │  ├─ UI/           # Shared UI building blocks
   │  └─ hooks/
   └─ lib/
      ├─ finance.js        # Time value of money maths
      ├─ loanPresets.js    # Example loans (EN/SV text)
      ├─ excelExports.js   # CSV export helpers
      ├─ authApi.js        # Mock auth calls
      ├─ authSession.js    # Signed-in state in sessionStorage
      ├─ authReturnTo.js   # Safe return-to redirects
      └─ *.test.js
```

## Main Features

- Email and password pages for log in, register and password reset
- Logout button in the sidebar
- English and Swedish language switch
- Capital Studio with present value, future value, savings plan and withdrawal analysis
- Loan workbench with example loans, an amortization chart and a cash-flow schedule
- Net present value and effective annual rate display
- Gold currency conversion strip
- CSV export of schedules
- Theme, accent and typography controls

## Authentication (mock)

`src/lib/authApi.js` simulates sign-in, registration and password reset. No request is sent and no account is created.

- Any email with a password of at least 8 characters signs you in.
- The welcome name is taken from the email address.
- The signed-in state and user are kept in `sessionStorage`, so they last for the browser tab.
- In development, the "Forgot password" page shows a demo reset link, because no email is sent.

Replace these functions with real API calls when a backend exists.

## Configuration

Tailwind scans:

```js
content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"]
```

Use relative imports, for example:

```jsx
import { fmtPct, fmtCurrency } from "../lib/finance.js";
```

## Troubleshooting

If Vite reports an import error:

1. Check that the file exists.
2. Check filename capitalization.
3. Use a relative import path.
4. Restart the development server.

Stop the development server with `Ctrl+C`.
