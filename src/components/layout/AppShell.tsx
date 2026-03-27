import { Link, Outlet } from "react-router-dom"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Building, LayoutDashboard, Users, BookOpen, FileText, Briefcase, Receipt, Store, CreditCard, Landmark, Wallet, Banknote, HardHat, GraduationCap, FolderKanban, ShoppingCart, Target } from "lucide-react"

export function AppShell() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50">
        <Sidebar>
          <SidebarHeader className="h-14 flex items-center px-4 font-bold border-b">
            FinanceOS
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <Link to="/">
                  <SidebarMenuButton>
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/organization">
                  <SidebarMenuButton>
                    <Building className="mr-2 h-4 w-4" />
                    Organization
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/users">
                  <SidebarMenuButton>
                    <Users className="mr-2 h-4 w-4" />
                    Users & Roles
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/accounting/chart-of-accounts">
                  <SidebarMenuButton>
                    <BookOpen className="mr-2 h-4 w-4" />
                    Chart of Accounts
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/accounting/journal-entries">
                  <SidebarMenuButton>
                    <FileText className="mr-2 h-4 w-4" />
                    Journal Entries
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/receivables/customers">
                  <SidebarMenuButton>
                    <Briefcase className="mr-2 h-4 w-4" />
                    Customers
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/receivables/invoices">
                  <SidebarMenuButton>
                    <Receipt className="mr-2 h-4 w-4" />
                    Invoices
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/payables/vendors">
                  <SidebarMenuButton>
                    <Store className="mr-2 h-4 w-4" />
                    Vendors
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/payables/bills">
                  <SidebarMenuButton>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Bills
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/banking/accounts">
                  <SidebarMenuButton>
                    <Landmark className="mr-2 h-4 w-4" />
                    Bank Accounts
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/banking/reconciliations">
                  <SidebarMenuButton>
                    <Wallet className="mr-2 h-4 w-4" />
                    Reconciliations
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/payroll/employees">
                  <SidebarMenuButton>
                    <Users className="mr-2 h-4 w-4" />
                    Employees
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/payroll/runs">
                  <SidebarMenuButton>
                    <Banknote className="mr-2 h-4 w-4" />
                    Payroll Runs
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/contractors/directory">
                  <SidebarMenuButton>
                    <HardHat className="mr-2 h-4 w-4" />
                    Contractors
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/contractors/payouts">
                  <SidebarMenuButton>
                    <FileText className="mr-2 h-4 w-4" />
                    Payouts
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/learners/cohorts">
                  <SidebarMenuButton>
                    <GraduationCap className="mr-2 h-4 w-4" />
                    Cohorts & Learners
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/learners/billing">
                  <SidebarMenuButton>
                    <Receipt className="mr-2 h-4 w-4" />
                    Learner Billing
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/projects/directory">
                  <SidebarMenuButton>
                    <FolderKanban className="mr-2 h-4 w-4" />
                    Projects Finance
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/procurement/purchase-orders">
                  <SidebarMenuButton>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Purchase Orders
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link to="/planning/budgets">
                  <SidebarMenuButton>
                    <Target className="mr-2 h-4 w-4" />
                    Budgets & Assets
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <main className="flex-1 flex flex-col">
          <header className="h-14 border-b bg-white flex items-center px-6 font-semibold shadow-sm justify-between">
            <div className="text-gray-700">Maarifasasa FinanceOS</div>
            <div className="flex items-center gap-4 text-sm font-medium">
              Admin User
            </div>
          </header>
          <div className="flex-1 p-6 overflow-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
