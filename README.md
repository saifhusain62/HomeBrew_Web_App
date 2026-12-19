# HomeBrew — frontend

A frontend-only rebuild of the HomeBrew service-business app (sample company: BrightNest Cleaning).
No backend — all data lives in `src/data/index.js`.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Framer Motion · Lenis (smooth scroll) · React Router · lucide-react icons

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages

| Route        | What's on it |
|--------------|--------------|
| `/login`     | Sign in + "Explore the live demo" (both open the dashboard) |
| `/signup`    | Create your workspace |
| `/dashboard` | KPI cards, weekly revenue chart (hover months), today's jobs with tabs, greeting panel, needs-attention, billing & quotes |
| `/schedule`  | Day / Week / Month views, drag scheduled jobs to move them, crew filter, mini calendar, crews today, assign unassigned job |
| `/jobs`      | Job stats, search + filters + tabs + pagination, job detail panel with live checklist & photo slots |
| `/customers` | Customer stats, list with filters, customer profile panel |
| `/invoices`  | Billing overview, invoices / quotes toggle, invoice preview with activity & reminders |
| `/team`      | Team stats, member cards, crews utilization, approve/decline time off, invite link |
| `/reports`   | Revenue vs target (Month / Quarter / Year), revenue by service donut, lead sources, HomeBrew AI insights |
| `/settings`  | Workspace, goals, billing defaults, price book (edit/add/toggle), account, danger zone |

Global: max content width 1550px, Lenis smooth scrolling on every page (login too), honey custom scrollbar,
a custom cursor (honey ring that grows over buttons/links and shows “Drag” / “Open” labels), ⌘K / Ctrl K search palette, `N` opens the New job dialog, HomeBrew AI chat drawer (canned answers),
notifications menu, profile menu, toasts for actions.

## Structure

```
src/
  App.jsx                 routes
  index.css               Tailwind theme tokens (colors, radii, shadows, honey gradients)
  lib/smooth.jsx          Lenis setup (scroll reset on route change)
  data/index.js           all sample data
  components/
    ui.jsx                Card, Badge, Avatar, Button, SegmentedTabs, Select, HexMeter, Modal, ...
    AppLayout.jsx         header/nav, search palette, AI drawer, notifications, toasts
    NewJobModal.jsx
  pages/                  one file per page
```
