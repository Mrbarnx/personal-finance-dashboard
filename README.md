# Vue 3 + TypeScript + Vite

# 💰 FinanceFlow – Personal Finance Dashboard

> A clean, responsive Vue 3 dashboard for tracking income/expenses with real-time balance updates and category-based filtering. Built with TypeScript and Tailwind CSS – all data persists locally via `localStorage`.

![Dashboard Preview](https://via.placeholder.com/800x400/1e293b/ffffff?text=FinanceFlow+Preview) <!-- Replace with actual screenshot -->

## 🌟 Features
- **Real-time balance tracking** – Instant updates as transactions change
- **Transaction management** – Add/delete income & expenses with category tagging
- **Smart filtering** – View transactions by category (Food, Bills, Entertainment, etc.)
- **Zero-config persistence** – All data saved automatically to browser `localStorage`
- **Mobile-first UI** – Fully responsive design for all devices
- **Dark/light mode** – Auto-adapts to system preferences

## ⚙️ Tech Stack
| Category       | Technologies                                                                 |
|----------------|------------------------------------------------------------------------------|
| Core Framework | [Vue 3](https://vuejs.org) (Composition API) + [TypeScript](https://www.typescriptlang.org) |
| Styling        | [Tailwind CSS](https://tailwindcss.com) + [Headless UI](https://headlessui.com)             |
| Tooling        | [Vite](https://vite.dev) (blazing fast dev server) + [Pinia](https://pinia.vuejs.org) (state management) |
| Persistence    | `localStorage` API (no backend required)                                    |
| Quality        | ESLint + Prettier + TypeScript strict mode                                   |

## 🚀 Quick Start
```bash
# Clone repo
git clone https://github.com/your-username/financeflow.git
cd financeflow

# Install dependencies
npm install

# Start dev server (port 5173)
npm run dev
