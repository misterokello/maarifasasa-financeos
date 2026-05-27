export type VendorStatus = 'Active' | 'Inactive' | 'On Hold'
export type BillStatus = 'Draft' | 'Pending Approval' | 'Approved' | 'Partially Paid' | 'Paid' | 'Overdue' | 'Cancelled'
export type VendorCategory = 'Software' | 'Internet' | 'Hardware' | 'Office Supplies' | 'Consulting' | 'Utilities' | 'Rent'

export interface Vendor {
  id: string
  name: string
  email: string
  phone: string
  category: VendorCategory
  contactPerson: string
  status: VendorStatus
  balance: number
  address: string
  taxId?: string
}

export interface Bill {
  id: string
  vendorId: string
  date: string
  dueDate: string
  amount: number
  balance: number
  status: BillStatus
  description: string
  category: VendorCategory
}

export interface BillPayment {
  id: string
  billId: string
  vendorId: string
  date: string
  amount: number
  method: 'Bank Transfer' | 'Cash' | 'Mobile Money' | 'Cheque'
  reference: string
}

export const initialVendors: Vendor[] = [
  { 
    id: 'VEND-001', 
    name: 'Uganda Baati', 
    email: 'sales@ugandabaati.com', 
    phone: '+256 700 112233', 
    category: 'Hardware', 
    contactPerson: 'James O.', 
    status: 'Active', 
    balance: 5000000, 
    address: 'Plot 12, Industrial Area, Kampala' 
  },
  { 
    id: 'VEND-002', 
    name: 'Liquid Telecom', 
    email: 'support@liquid.tech', 
    phone: '+256 772 998877', 
    category: 'Internet', 
    contactPerson: 'Sarah M.', 
    status: 'Active', 
    balance: 1500000, 
    address: 'Bugolobi, Kampala' 
  },
  { 
    id: 'VEND-003', 
    name: 'Microsoft Ireland', 
    email: 'billing@microsoft.com', 
    phone: '+353 1 123 4567', 
    category: 'Software', 
    contactPerson: 'Accounts Payable', 
    status: 'Active', 
    balance: 2800000, 
    address: 'One Microsoft Place, Dublin' 
  },
  { 
    id: 'VEND-004', 
    name: 'NWSC', 
    email: 'billing@nwsc.co.ug', 
    phone: '0800 100 200', 
    category: 'Utilities', 
    contactPerson: 'Customer Care', 
    status: 'Active', 
    balance: 450000, 
    address: 'Plot 39, Jinja Road, Kampala' 
  }
]

export const initialBills: Bill[] = [
  { 
    id: 'BILL-2026-001', 
    vendorId: 'VEND-002', 
    date: '2026-03-01', 
    dueDate: '2026-03-15', 
    amount: 1500000, 
    balance: 1500000, 
    status: 'Overdue', 
    description: 'Dedicated Fiber Internet - March',
    category: 'Internet'
  },
  { 
    id: 'BILL-2026-002', 
    vendorId: 'VEND-001', 
    date: '2026-03-20', 
    dueDate: '2026-04-20', 
    amount: 5000000, 
    balance: 5000000, 
    status: 'Pending Approval', 
    description: 'Roofing Materials for Site B',
    category: 'Hardware'
  },
  { 
    id: 'BILL-2026-003', 
    vendorId: 'VEND-003', 
    date: '2026-04-01', 
    dueDate: '2026-04-30', 
    amount: 2800000, 
    balance: 0, 
    status: 'Paid', 
    description: 'Azure Cloud Services - March',
    category: 'Software'
  }
]

export const initialBillPayments: BillPayment[] = [
  { id: 'BPAY-001', billId: 'BILL-2026-003', vendorId: 'VEND-003', date: '2026-04-05', amount: 2800000, method: 'Bank Transfer', reference: 'REF-TX-9911' }
]
