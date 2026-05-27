export interface CompanyProfile {
  name: string
  registrationNumber: string
  taxId: string
  address: string
  baseCurrency: string
  website: string
}

export interface Branch {
  id: string
  name: string
  location: string
  status: 'active' | 'inactive'
}

export interface BusinessUnit {
  id: string
  name: string
  status: 'active' | 'inactive'
  description: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'Super Admin' | 'Finance Manager' | 'Accountant' | 'Viewer'
  status: 'Active' | 'Inactive'
  lastLogin: string
}

export const initialCompany: CompanyProfile = {
  name: "Maarifasasa Limited",
  registrationNumber: "8002000000123",
  taxId: "1002003004",
  address: "Plot 12, Kampala Road, Kampala, Uganda",
  baseCurrency: "UGX",
  website: "www.maarifasasa.com"
}

export const initialBranches: Branch[] = [
  { id: 'br-1', name: "Kampala (HQ)", location: "Uganda", status: 'active' },
  { id: 'br-2', name: "Nairobi", location: "Kenya", status: 'active' },
  { id: 'br-3', name: "Lagos", location: "Nigeria", status: 'inactive' }
]

export const initialBusinessUnits: BusinessUnit[] = [
  { id: 'bu-1', name: "Academy", status: 'active', description: "Educational programs and certification" },
  { id: 'bu-2', name: "Talent Accelerator", status: 'active', description: "Placement and career growth" },
  { id: 'bu-3', name: "Managed Services", status: 'active', description: "Enterprise software solutions" }
]

export const initialUsers: User[] = [
  { id: 'u-1', name: "John Doe", email: "john@maarifasasa.com", role: "Super Admin", status: "Active", lastLogin: "2 mins ago" },
  { id: 'u-2', name: "Jane Smith", email: "jane@maarifasasa.com", role: "Finance Manager", status: "Active", lastLogin: "1 hour ago" },
  { id: 'u-3', name: "Tom Brown", email: "tom@maarifasasa.com", role: "Accountant", status: "Inactive", lastLogin: "2 days ago" },
  { id: 'u-4', name: "Sarah Wilson", email: "sarah@maarifasasa.com", role: "Viewer", status: "Active", lastLogin: "Yesterday" }
]
