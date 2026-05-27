export const ACCOUNT_TYPES = ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'] as const
export type AccountType = (typeof ACCOUNT_TYPES)[number]

export interface Account {
  code: string
  name: string
  type: AccountType
  status: 'Active' | 'Inactive'
  balance: number
  description: string
}

export interface JournalLine {
  accountId: string
  accountName: string
  description: string
  debit: number
  credit: number
}

export interface JournalEntry {
  id: string
  date: string
  reference: string
  description: string
  status: 'Draft' | 'Posted' | 'Archived'
  lines: JournalLine[]
  createdBy: string
}

export const initialAccounts: Account[] = [
  // Assets
  { code: "1000", name: "Cash on Hand", type: "Asset", status: "Active", balance: 5000000, description: "Physical cash in office vault" },
  { code: "1010", name: "Stanbic Bank Operating", type: "Asset", status: "Active", balance: 45000000, description: "Main operational bank account" },
  { code: "1200", name: "Accounts Receivable", type: "Asset", status: "Active", balance: 12500000, description: "Outstanding learner invoices" },
  // Liabilities
  { code: "2000", name: "Accounts Payable", type: "Liability", status: "Active", balance: 8000000, description: "Owed to vendors and suppliers" },
  { code: "2100", name: "VAT Payable", type: "Liability", status: "Active", balance: 1500000, description: "Value Added Tax collected" },
  // Equity
  { code: "3000", name: "Retained Earnings", type: "Equity", status: "Active", balance: 35000000, description: "Accumulated profits" },
  { code: "3100", name: "Share Capital", type: "Equity", status: "Active", balance: 10000000, description: "Initial investment" },
  // Revenue
  { code: "4000", name: "Academy Revenue", type: "Revenue", status: "Active", balance: 0, description: "Income from educational programs" },
  { code: "4100", name: "Services Revenue", type: "Revenue", status: "Active", balance: 0, description: "Income from managed services" },
  // Expenses
  { code: "5000", name: "Payroll Expense", type: "Expense", status: "Active", balance: 0, description: "Employee salaries and benefits" },
  { code: "5100", name: "Office Rent", type: "Expense", status: "Active", balance: 0, description: "Monthly office space rental" },
  { code: "5200", name: "Utility Bills", type: "Expense", status: "Active", balance: 0, description: "Electricity, water, and internet" },
]

export const initialJournalEntries: JournalEntry[] = [
  {
    id: "JE-001",
    date: "2026-03-01",
    reference: "Opening Balances",
    description: "Migration of opening balances from legacy system",
    status: "Posted",
    createdBy: "Admin",
    lines: [
      { accountId: "1010", accountName: "Stanbic Bank Operating", description: "Opening balance", debit: 45000000, credit: 0 },
      { accountId: "3100", accountName: "Share Capital", description: "Opening balance", debit: 0, credit: 45000000 },
    ]
  },
  {
    id: "JE-002",
    date: "2026-03-15",
    reference: "Rent Payment",
    description: "March office rent for Kampala HQ",
    status: "Posted",
    createdBy: "Finance Manager",
    lines: [
      { accountId: "5100", accountName: "Office Rent", description: "Rent payment", debit: 2500000, credit: 0 },
      { accountId: "1010", accountName: "Stanbic Bank Operating", description: "Rent payment", debit: 0, credit: 2500000 },
    ]
  },
  {
    id: "JE-003",
    date: "2026-03-28",
    reference: "Depreciation Q1",
    description: "Quarterly depreciation of office equipment",
    status: "Draft",
    createdBy: "Accountant",
    lines: [
      { accountId: "5900", accountName: "Depreciation Expense", description: "Q1 Depreciation", debit: 1200000, credit: 0 },
      { accountId: "1800", accountName: "Accumulated Depreciation", description: "Q1 Depreciation", debit: 0, credit: 1200000 },
    ]
  }
]
