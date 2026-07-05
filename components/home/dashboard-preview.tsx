import {
  Bell,
  ChevronDown,
  CreditCard,
  FileText,
  Home,
  Landmark,
  ListChecks,
  Receipt,
  Search,
  Send,
  User,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { brand } from "@/lib/site-config";

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const accounts = [
  { name: "Payroll", balance: 2847291.45 },
  { name: "Operating Expenses", balance: 4120583.12 },
  { name: "Treasury", balance: 5614335.7 },
];

const quickActions = [
  "Send",
  "Request",
  "Transfer",
  "Deposit",
  "Pay Bill",
  "Create Invoice",
];

const sidebarItems = [
  { icon: Home, label: "Home", active: true },
  { icon: ListChecks, label: "Tasks", badge: "10" },
  { icon: Receipt, label: "Transactions" },
  { icon: Send, label: "Payments" },
  { icon: CreditCard, label: "Cards" },
  { icon: Landmark, label: "Capital" },
  { icon: Wallet, label: "Accounts" },
];

const workflowItems = [
  { icon: Receipt, label: "Bill Pay" },
  { icon: FileText, label: "Invoicing" },
  { icon: Wallet, label: "Reimbursements" },
];

function BalanceChart() {
  return (
    <svg viewBox="0 0 300 80" className="h-20 w-full" preserveAspectRatio="none">
      <polyline
        fill="none"
        stroke="#5266E0"
        strokeWidth="2"
        points="0,60 30,55 60,58 90,45 120,50 150,35 180,40 210,25 240,30 270,15 300,20"
      />
      <polyline
        fill="url(#chartGradient)"
        stroke="none"
        points="0,60 30,55 60,58 90,45 120,50 150,35 180,40 210,25 240,30 270,15 300,20 300,80 0,80"
      />
      <defs>
        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5266E0" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#5266E0" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DashboardPreview() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-x-auto">
        <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-2xl shadow-black/5">
        <div className="flex min-w-[640px]">
          {/* Sidebar */}
          <aside className="w-48 shrink-0 border-r border-border bg-gray-50/80 p-4">
            <p className="mb-6 text-xs font-semibold text-foreground">
              Skyline Systems
            </p>
            <nav className="space-y-1">
              {sidebarItems.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs ${
                    item.active
                      ? "bg-white font-medium text-foreground shadow-sm"
                      : "text-muted-foreground"
                  }`}
                >
                  <item.icon className="h-3.5 w-3.5" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="h-4 px-1 text-[10px]">
                      {item.badge}
                    </Badge>
                  )}
                </div>
              ))}
            </nav>
            <p className="mb-2 mt-6 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Workflows
            </p>
            <nav className="space-y-1">
              {workflowItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-muted-foreground"
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.label}
                </div>
              ))}
            </nav>
          </aside>

          {/* Main panel */}
          <div className="min-w-0 flex-1 p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-gray-50 px-3 py-1.5">
                <Search className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Search</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium">
                  Move Money
                  <ChevronDown className="h-3 w-3" />
                </button>
                <button className="rounded-lg p-1.5 hover:bg-gray-50">
                  <Bell className="h-4 w-4 text-muted-foreground" />
                </button>
                <button className="rounded-lg p-1.5 hover:bg-gray-50">
                  <User className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            <h2 className="text-lg font-semibold">Welcome, Jane</h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  key={action}
                  className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground/80 transition-colors hover:bg-gray-50"
                >
                  {action}
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs text-muted-foreground">ClearLedger Balance</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight">
                  {formatter.format(12582210.27)}
                </p>
                <p className="mt-3 text-[10px] text-muted-foreground">
                  Last 30 Days
                </p>
                <BalanceChart />
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="mb-3 text-xs font-medium text-muted-foreground">
                  Accounts
                </p>
                <div className="space-y-3">
                  {accounts.map((account) => (
                    <div
                      key={account.name}
                      className="flex items-center justify-between"
                    >
                      <span className="text-xs text-foreground/80">
                        {account.name}
                      </span>
                      <span className="text-xs font-medium">
                        {formatter.format(account.balance)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-foreground px-4 py-2.5">
          <p className="text-center text-[10px] text-white/80 sm:text-xs">
            {brand.legalDisclaimer}
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
