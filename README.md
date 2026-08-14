<div align="center">

# 💳 ClearLedger

### **Modern Business Banking & Financial Operations Platform**

*Powerful banking. Simplified finances. Built for high-growth startups, scaleups, and modern enterprises.*

[![Next.js](https://img.shields.io/badge/Next.js-16.2.10-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

[**Explore Pages**](#-page-routes--structure) • [**Quick Start**](#-getting-started) • [**Features**](#-key-features) • [**Tech Stack**](#-tech-stack) • [**Architecture**](#-project-architecture)

---

</div>

## 📌 Overview

**ClearLedger** is a financial operations and business banking web application designed with a clean, high-performance user experience. It provides businesses with unified treasury management, multi-account checking, corporate card issuing, automated bill pay, and workflow automation.

Built with **Next.js 16 (App Router)**, **React 19**, and **Tailwind CSS v4**, the interface pairs fluid micro-interactions and accessible Radix UI primitives with enterprise-grade financial dashboard layouts.

---

## ✨ Key Features

| Category | Highlights |
| :--- | :--- |
| 🏦 **Multi-Account Checking** | Segregate balances into dedicated accounts (Payroll, OpEx, Treasury) with zero hidden fees and FDIC partner security. |
| 💳 **Corporate Spend Controls** | Issue instant virtual cards and physical employee cards with real-time budget limits, categories, and one-click freezing. |
| 📈 **Automated Treasury** | Sweep idle cash into high-yield funds automatically while preserving same-day liquidity. |
| 🧾 **Invoicing & Bill Pay** | Send branded digital invoices, manage accounts payable queues, and automate vendor payout schedules. |
| 📊 **Interactive Dashboard Preview** | High-fidelity interactive financial dashboard mockup featuring live-styled balance trajectories, quick actions, and task management. |
| 🎯 **Tailored Solutions** | Specialized banking configurations designed specifically for **Startups**, **SMBs**, and **Enterprises**. |
| 🎨 **Design System & UI Components** | Reusable, fully-typed component library built on top of Radix UI primitives with custom animations and responsive layouts. |

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16 (App Router & Turbopack)](https://nextjs.org/)
- **Core Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with PostCSS
- **UI Primitives:** [Radix UI](https://www.radix-ui.com/) (Accordion, Dialog, Dropdown Menu, Separator, Sheet, Slot)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Class Utilities:** `clsx`, `tailwind-merge`, `class-variance-authority`
- **Linting & Code Quality:** [ESLint 9](https://eslint.org/) with `eslint-config-next`

---

## 🧭 Page Routes & Structure

The application includes dedicated routes for marketing, product deep-dives, solution guides, and pricing:

| Route | Description |
| :--- | :--- |
| [`/`](file:///g:/Cursor/WebSite/app/page.tsx) | **Landing Page** — Hero banner, interactive dashboard showcase, core feature pillars, social proof, and call-to-action. |
| [`/products`](file:///g:/Cursor/WebSite/app/products/page.tsx) | **Products Breakdown** — Deep dive into Checking, Corporate Cards, Treasury, and Bill Pay capabilities. |
| [`/solutions`](file:///g:/Cursor/WebSite/app/solutions/page.tsx) | **Industry Solutions** — Tailored playbooks for Startups, Growing SMBs, and Large Enterprises. |
| [`/pricing`](file:///g:/Cursor/WebSite/app/pricing/page.tsx) | **Pricing & Tiers** — Transparent tier comparisons (Starter, Growth, Enterprise) and FAQ accordion. |
| [`/resources`](file:///g:/Cursor/WebSite/app/resources/page.tsx) | **Knowledge Center** — Financial guides, product changelogs, blog articles, and help center topics. |
| [`/about`](file:///g:/Cursor/WebSite/app/about/page.tsx) | **Company & Team** — ClearLedger story, leadership team profiles, mission statement, and career opportunities. |

---

## 📁 Project Architecture

```plaintext
clearledger/
├── app/                        # Next.js App Router (Pages & Layouts)
│   ├── about/                  # About & Team page
│   ├── pricing/                # Pricing plans & FAQ
│   ├── products/               # Product feature breakdown
│   ├── resources/              # Guides, blog & documentation
│   ├── solutions/              # Startup, SMB & Enterprise solutions
│   ├── favicon.ico             # App icon
│   ├── globals.css             # Global styles & Tailwind v4 theme variables
│   ├── layout.tsx              # Root HTML layout with Navbar & Footer
│   └── page.tsx                # Home page
├── components/                 # UI Component Architecture
│   ├── home/                   # Home page sections (Hero, DashboardPreview, Features, etc.)
│   ├── layout/                 # Shared header, navigation dropdowns, footer
│   ├── shared/                 # Reusable cross-page sections (CTA banners, headers)
│   └── ui/                     # Accessible UI kit (Button, Badge, Sheet, Dialog, Accordion)
├── lib/                        # Configuration & Data Models
│   ├── content/                # Typed static content for all pages
│   ├── site-config.ts          # Navigation links, metadata, and brand constants
│   └── utils.ts                # Class helper utility (cn)
├── public/                     # Static media & assets
├── next.config.ts              # Next.js runtime configuration
├── package.json                # Project dependencies & npm scripts
├── tsconfig.json               # TypeScript configuration
└── postcss.config.mjs          # PostCSS configuration
```

---

## 🚀 Getting Started

Follow these steps to set up and run ClearLedger locally on your machine.

### Prerequisites

- **Node.js**: `v18.18.0` or higher (Node 20+ recommended)
- **Package Manager**: `npm`, `pnpm`, `yarn`, or `bun`

### 1. Clone the Repository

```bash
git clone https://github.com/soumikbelel3-commits/clearledger.git
cd clearledger
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
# or
bun install
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application with live hot-reloading (Turbopack).

---

## 📜 Available Scripts

In the project directory, you can run:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the development server at `http://localhost:3000` using Turbopack. |
| `npm run build` | Compiles and optimizes the application for production deployment. |
| `npm run start` | Boots up the production server after running `npm run build`. |
| `npm run lint` | Runs ESLint to check for code style issues and syntax errors. |

---

## 🚀 Deployment

The fastest way to deploy this project is via the [Vercel Platform](https://vercel.com/new):

1. Push your changes to GitHub.
2. Import the `clearledger` repository into Vercel.
3. Next.js defaults will be detected automatically.
4. Click **Deploy**.

For custom hosting or containerized environments:

```bash
# Build production bundle
npm run build

# Start production server
npm run start
```

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve ClearLedger:

1. **Fork** the repository.
2. **Create** a new feature branch (`git checkout -b feature/amazing-feature`).
3. **Commit** your changes (`git commit -m 'Add some amazing feature'`).
4. **Push** to the branch (`git push origin feature/amazing-feature`).
5. Open a **Pull Request**.

---

## 📄 License & Disclaimer

- **License:** Distributed under the [MIT License](./LICENSE).
- **Disclaimer:** *ClearLedger is a financial technology company, not a bank. Banking services provided through partner financial institutions; Member FDIC.*

<div align="center">

Made with ❤️ by [Soumik Belel](https://github.com/soumikbelel3-commits)

</div>
