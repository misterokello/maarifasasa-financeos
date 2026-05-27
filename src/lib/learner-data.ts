export type LearnerStatus = 'Active' | 'Withdrawn' | 'Graduated' | 'Alumni'
export type InvoiceStatus = 'Paid' | 'Unpaid' | 'Overdue' | 'Partially Paid' | 'Cancelled'
export type PaymentMethod = 'Bank Transfer' | 'Cash' | 'Mobile Money' | 'Card'

export interface Learner {
  id: string
  name: string
  email: string
  cohortId: string
  status: LearnerStatus
  joinedDate: string
}

export interface Cohort {
  id: string
  name: string
  program: string
  startDate: string
}

export interface LearnerInvoice {
  id: string
  learnerId: string
  cohortId: string
  date: string
  dueDate: string
  amount: number
  balance: number
  status: InvoiceStatus
  description: string
}

export interface LearnerPayment {
  id: string
  invoiceId: string
  learnerId: string
  date: string
  amount: number
  method: PaymentMethod
  reference: string
}

export const initialCohorts: Cohort[] = [
  { id: 'COH-001', name: 'Software Engineering Q1 2026', program: 'Talent Accelerator', startDate: '2026-01-15' },
  { id: 'COH-002', name: 'Data Science Q2 2026', program: 'Academy', startDate: '2026-04-01' }
]

export const initialLearners: Learner[] = [
  { id: 'L-001', name: 'John Doe', email: 'john.doe@example.com', cohortId: 'COH-001', status: 'Active', joinedDate: '2026-01-15' },
  { id: 'L-002', name: 'Jane Smith', email: 'jane.smith@example.com', cohortId: 'COH-001', status: 'Active', joinedDate: '2026-01-15' },
  { id: 'L-003', name: 'Sam Malinga', email: 'sam.m@example.com', cohortId: 'COH-002', status: 'Active', joinedDate: '2026-04-01' },
  { id: 'L-004', name: 'Alice Wambui', email: 'alice.w@example.com', cohortId: 'COH-002', status: 'Active', joinedDate: '2026-04-01' }
]

export const initialInvoices: LearnerInvoice[] = [
  { 
    id: 'LB-1001', 
    learnerId: 'L-001', 
    cohortId: 'COH-001', 
    date: '2026-01-20', 
    dueDate: '2026-02-20', 
    amount: 1500000, 
    balance: 500000, 
    status: 'Partially Paid', 
    description: 'Quarter 1 Tuition Fees' 
  },
  { 
    id: 'LB-1002', 
    learnerId: 'L-002', 
    cohortId: 'COH-001', 
    date: '2026-01-20', 
    dueDate: '2026-02-20', 
    amount: 1500000, 
    balance: 0, 
    status: 'Paid', 
    description: 'Quarter 1 Tuition Fees' 
  },
  { 
    id: 'LB-1003', 
    learnerId: 'L-003', 
    cohortId: 'COH-002', 
    date: '2026-04-05', 
    dueDate: '2026-05-05', 
    amount: 2000000, 
    balance: 2000000, 
    status: 'Unpaid', 
    description: 'Enrollment & Term 1 Fees' 
  },
  { 
    id: 'LB-1004', 
    learnerId: 'L-004', 
    cohortId: 'COH-002', 
    date: '2026-04-05', 
    dueDate: '2026-03-25', // Overdue for demo
    amount: 2000000, 
    balance: 2000000, 
    status: 'Overdue', 
    description: 'Enrollment & Term 1 Fees' 
  }
]

export const initialPayments: LearnerPayment[] = [
  { id: 'PAY-001', invoiceId: 'LB-1001', learnerId: 'L-001', date: '2026-01-25', amount: 1000000, method: 'Bank Transfer', reference: 'BTX99283' },
  { id: 'PAY-002', invoiceId: 'LB-1002', learnerId: 'L-002', date: '2026-01-22', amount: 1500000, method: 'Mobile Money', reference: 'MM-8812' }
]
