export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  status: 'Active' | 'Inactive'
  totalInvoiced: number
  balance: number
  category: 'Enterprise' | 'Startup' | 'NGO' | 'Learner'
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  amount: number
}

export interface Invoice {
  id: string
  customerId: string
  customerName: string
  date: string
  dueDate: string
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled'
  items: InvoiceItem[]
  subtotal: number
  tax: number
  total: number
  notes: string
}

export const initialCustomers: Customer[] = [
  { 
    id: "CUST-001", 
    name: "MTN Uganda", 
    email: "billing@mtn.co.ug", 
    phone: "+256 772 123456", 
    address: "Munyonyo, Kampala",
    status: "Active", 
    totalInvoiced: 45000000, 
    balance: 10000000,
    category: 'Enterprise'
  },
  { 
    id: "CUST-002", 
    name: "SafeBoda", 
    email: "finance@safeboda.com", 
    phone: "+256 701 987654", 
    address: "Kyadondo Road, Kampala",
    status: "Active", 
    totalInvoiced: 25000000, 
    balance: 5000000,
    category: 'Startup'
  },
  { 
    id: "CUST-003", 
    name: "Save the Children", 
    email: "procurement@savechildren.org", 
    phone: "+256 414 123000", 
    address: "Lugogo Bypass, Kampala",
    status: "Active", 
    totalInvoiced: 120000000, 
    balance: 0,
    category: 'NGO'
  },
  { 
    id: "CUST-004", 
    name: "Alex Malinga", 
    email: "alex.m@gmail.com", 
    phone: "+256 750 111222", 
    address: "Ntinda, Kampala",
    status: "Active", 
    totalInvoiced: 3500000, 
    balance: 1500000,
    category: 'Learner'
  }
]

export const initialInvoices: Invoice[] = [
  {
    id: "INV-2026-001",
    customerId: "CUST-001",
    customerName: "MTN Uganda",
    date: "2026-03-01",
    dueDate: "2026-03-31",
    status: "Sent",
    subtotal: 8474576,
    tax: 1525424,
    total: 10000000,
    notes: "Q1 Talent Sourcing Services",
    items: [
      { id: "itm-1", description: "Senior Software Engineer Placement", quantity: 1, unitPrice: 10000000, amount: 10000000 }
    ]
  },
  {
    id: "INV-2026-002",
    customerId: "CUST-002",
    customerName: "SafeBoda",
    date: "2026-03-15",
    dueDate: "2026-04-14",
    status: "Paid",
    subtotal: 4237288,
    tax: 762712,
    total: 5000000,
    notes: "Academy Batch 04 Training",
    items: [
      { id: "itm-2", description: "Node.js Backend Training - 5 Learners", quantity: 5, unitPrice: 1000000, amount: 5000000 }
    ]
  },
  {
    id: "INV-2026-003",
    customerId: "CUST-004",
    customerName: "Alex Malinga",
    date: "2026-03-20",
    dueDate: "2026-03-27",
    status: "Overdue",
    subtotal: 1271186,
    tax: 228814,
    total: 1500000,
    notes: "Course Fee - Fullstack Web Dev",
    items: [
      { id: "itm-3", description: "Tuition Fee - Installment 2", quantity: 1, unitPrice: 1500000, amount: 1500000 }
    ]
  }
]
