FlowForge

FlowForge is a React and Vite frontend for exploring time value of money, capital allocation, loans, cash flows, gold-backed currency values, and investment scenarios.

It is a frontend only. There is no backend yet, and sign-in is a mock (see Authentication).

Live site: <!-- TODO: link to the deployed site, if you have one --> Repository: <!-- TODO: link to the GitHub repository -->

Contents
Tech stack
Getting started
Project structure
Main features
Code conventions
Planning and sketch
Version control
How I used AI
Responsive design
Technical choices
How I judged what the AI gave me
Authentication (mock)
Configuration and troubleshooting
Tech stack
React 19 and React Router
Vite 8
Tailwind CSS 3 plus plain CSS in src/index.css
Radix UI primitives
Recharts, Lucide React and Sonner
Getting started
Requirements
Node.js 20.19 or later (22.12 or later also works)
npm
Installation

From the project root:

bash
npm install
Development
bash
npm run dev

Open the URL shown in the terminal, usually http://localhost:5173.

Available commands
bash
npm run dev       # Start the development server
npm run build     # Create a production build in dist/
npm run preview   # Preview the production build
npm test          # Run the unit tests (node --test)

There is no linter or type checker configured. Code is formatted with Prettier (npx prettier --write src).

Project structure
text
frontend_flowforge/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ public/
├─ docs/                 # Sketches and planning material (see Planning and sketch)
└─ src/
   ├─ app.jsx            # App shell, state and page routing
   ├─ main.jsx
   ├─ index.css          # All custom CSS
   ├─ assets/
   ├─ pages/             # login, register, forgot-password, reset-password, page-not-found
   ├─ components/        # Capital Studio, loan workbench, cards, sidebar parts
   │  ├─ ui/             # Shared UI building blocks
   │  └─ hooks/
   └─ lib/
      ├─ finance.js            # Time value of money maths
      ├─ currency-formatter.js # Currency formatting per language
      ├─ geo-locale.js         # Picks language and currency from location
      ├─ loan-presets.js       # Example loans (EN/SV text)
      ├─ loan-spotlight-data.js
      ├─ scenario-notes.js     # Notes saved in localStorage
      ├─ excel-exports.js      # CSV export helpers
      ├─ auth-api.js           # Mock auth calls
      ├─ auth-session.js       # Signed-in state in sessionStorage
      ├─ auth-return-to.js     # Safe return-to redirects
      └─ *.test.js
Main features
Email and password pages for log in, register and password reset
Logout button in the sidebar
English and Swedish language switch
Capital Studio with present value, future value, savings plan and withdrawal analysis
Loan workbench with example loans, an amortization chart and a cash-flow schedule
Net present value and effective annual rate display
Gold currency conversion strip
CSV export of schedules
Theme, accent and typography controls
Code conventions
File names: lowercase with hyphens, for example cash-flow-timeline.jsx.
CSS classes: BEM (block__element--modifier), with the block named after its component, for example cash-flow-timeline__node. The brand prefixes flowforge- and ff- are kept for shared parts such as charts, commands and alerts.
Formatting: Prettier, LF line endings (.prettierrc, .editorconfig).
JavaScript: declared functions for handlers, one clear job per function, and shared logic in src/lib/ instead of copies in several components.
Text: each component keeps its English and Swedish text in a TEXT object.
Planning and sketch
<!-- Write this section yourself. Requirement: a sketch of the page layout is in the repo, and the finished page matches the sketch, or the README explains why not. 1. Put the sketch in the repo, for example docs/sketch.png, and link it below. 2. Say in a few sentences how you planned the layout (what goes where, and why). 3. Compare the sketch with the finished page. -->

Sketch: <!-- TODO: ![Sketch of the layout](docs/sketch.png) -->

Planned layout: <!-- TODO: a few sentences about the plan -->

Sketch compared with the finished page:

Part of the page	In the sketch	In the finished page	Why it changed (if it did)
<!-- TODO e.g. Sidebar -->
<!-- TODO e.g. Dashboard header -->
<!-- TODO -->
Version control
<!-- Requirement: the project is under Git and uploaded to GitHub, and the repo has a few commits whose messages say what each change does. Decide yourself how many is reasonable. -->
GitHub repository: <!-- TODO: link -->
How I used Git: <!-- TODO: e.g. one commit per finished part, branches or not -->

Commit messages should say what the change does. Examples of the style:

text
Add language switch to the sidebar
Fix NPV mismatch by sharing one discount function
Rename files to lowercase with hyphens
<!-- TODO: optionally list the commits you are proudest of and what each one did. -->
How I used AI
<!-- Requirement: describe how you used AI, with at least two concrete examples. For each example: what you asked for, what you got, and what you did with it. Media queries and other responsive styling may be generated with AI, but you must be able to explain what they do and why the page needs them. -->

Overall: <!-- TODO: 2-4 sentences. Which tool(s), and what for (code, explanations, tests, translation, reviews)? -->

Example 1: <!-- TODO: short title -->
What I asked for: <!-- TODO: the request, in your own words or quoted -->
What I got: <!-- TODO: summary of the answer or code -->
What I did with it: <!-- TODO: used as is / changed / rejected, and why -->
Example 2: <!-- TODO: short title -->
What I asked for: <!-- TODO -->
What I got: <!-- TODO -->
What I did with it: <!-- TODO -->
Example 3 (optional): <!-- TODO -->
What I asked for: <!-- TODO -->
What I got: <!-- TODO -->
What I did with it: <!-- TODO -->
Responsive design
<!-- Media queries and other responsive styling may be AI-generated. Explain what they do and why the page needs them. Find them with: search "@media" in src/index.css. -->

The page is meant to work on a laptop and on a mobile phone.

Breakpoint / rule	What it changes	Why the page needs it
<!-- TODO e.g. @media (max-width: 768px) -->
<!-- TODO -->
<!-- TODO -->

Other responsive techniques I used: <!-- TODO: e.g. flexbox wrapping, relative units, max-width on images -->

Generated with AI? <!-- TODO: say which parts, and that you can explain them -->

Technical choices
<!-- Requirement: motivate your technical choices, i.e. why you solved something in a certain way. Pick the decisions that matter most. Mention what else you considered, if anything. -->
Choice	Why I did it this way	Alternative I considered
React and Vite	<!-- TODO -->	<!-- TODO -->
Tailwind plus a single index.css	<!-- TODO -->	<!-- TODO -->
English and Swedish text kept in a TEXT object per component	<!-- TODO -->	<!-- TODO e.g. a translation library -->
Finance maths in src/lib/finance.js, one shared discount function	<!-- TODO -->	<!-- TODO -->
Mock authentication with sessionStorage	<!-- TODO -->	<!-- TODO -->
Unit tests with Node's built-in test runner	<!-- TODO -->	<!-- TODO -->
<!-- TODO another choice -->

Interactivity I wrote myself (and can explain):

<!-- TODO: list the features, for example the sidebar calendar, the collapsible sidebar sections, arrow-key navigation, the cash-flow editing, the location dialog, the CSV export, and the Ctrl+K handler. One line each about how it works. -->

Libraries and components I did not write: <!-- TODO: say what comes from libraries (for example Radix UI, Recharts, Sonner) and why you chose to use them -->

How I judged what the AI gave me
<!-- Requirement: describe how you judged the AI's output: what you kept, what you changed, and why. -->

How I checked it: <!-- TODO: e.g. ran it, read the code, wrote tests, checked it against the course requirements, validated the HTML -->

What the AI gave me	Kept	Changed	Why
<!-- TODO -->	<!-- TODO -->	<!-- TODO -->	<!-- TODO -->
<!-- TODO -->
<!-- TODO -->

Something the AI got wrong or I disagreed with: <!-- TODO -->

What I learned: <!-- TODO (optional) -->

Authentication (mock)

src/lib/auth-api.js simulates sign-in, registration and password reset. No request is sent and no account is created.

Any email with a password of at least 8 characters signs you in.
The welcome name is taken from the email address.
The signed-in state and user are kept in sessionStorage, so they last for the browser tab.
In development, the "Forgot password" page shows a demo reset link, because no email is sent.

Replace these functions with real API calls when a backend exists.

Configuration and troubleshooting

Tailwind scans:

js
content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"]

Use relative imports, for example:

jsx
import { fmtPct, fmtCurrency } from "../lib/finance.js";

If Vite reports an import error:

Check that the file exists.
Check the file name and its capitalization. All files are lowercase with hyphens, and the UI folder is ui.
Use a relative import path.
Restart the development server.

Stop the development server with Ctrl+C.