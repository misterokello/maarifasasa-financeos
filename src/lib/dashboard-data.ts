export interface Transaction {
  id: string
  name: string
  date: string
  amount: number
  currency: string
  type: 'deposit' | 'withdrawal'
  desc: string
  category: string
  status: 'completed' | 'pending' | 'failed'
}

export const recentTransactions: Transaction[] = [
  {
    id: 'tx-1',
    name: "MTN Mobile Money",
    date: "Today",
    amount: 5000000,
    currency: "UGX",
    type: "deposit",
    desc: "Learner Payment - Batch 04",
    category: "Revenue",
    status: "completed"
  },
  {
    id: 'tx-2',
    name: "Uganda Baati",
    date: "Yesterday",
    amount: 2500000,
    currency: "UGX",
    type: "withdrawal",
    desc: "Roofing materials for Project Alpha",
    category: "Procurement",
    status: "completed"
  },
  {
    id: 'tx-3',
    name: "Stanbic POS Deposit",
    date: "Mar 28",
    amount: 10000000,
    currency: "UGX",
    type: "deposit",
    desc: "Batch Settlement - Main Campus",
    category: "Revenue",
    status: "completed"
  },
  {
    id: 'tx-4',
    name: "Payroll Run (March)",
    date: "Mar 26",
    amount: 24000000,
    currency: "UGX",
    type: "withdrawal",
    desc: "Monthly Salaries - All Staff",
    category: "Payroll",
    status: "completed"
  },
  {
    id: 'tx-5',
    name: "Umeme Limited",
    date: "Mar 25",
    amount: 850000,
    currency: "UGX",
    type: "withdrawal",
    desc: "Utilities - Main Office",
    category: "Operations",
    status: "completed"
  },
  {
    id: 'tx-6',
    name: "National Water",
    date: "Mar 24",
    amount: 120000,
    currency: "UGX",
    type: "withdrawal",
    desc: "Water Bill - Q1",
    category: "Operations",
    status: "completed"
  }
]

export const cashflowData = [
  { month: "Oct", inflow: 32000000, outflow: 28000000 },
  { month: "Nov", inflow: 45000000, outflow: 35000000 },
  { month: "Dec", inflow: 28000000, outflow: 42000000 },
  { month: "Jan", inflow: 55000000, outflow: 30000000 },
  { month: "Feb", inflow: 48000000, outflow: 38000000 },
  { month: "Mar", inflow: 62000000, outflow: 45000000 },
]
