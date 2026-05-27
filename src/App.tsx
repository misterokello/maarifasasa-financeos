import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/auth-context'
import { AppShell } from './components/layout/AppShell'
import { Login } from './pages/Login'
import { ForgotPassword } from './pages/ForgotPassword'
import { UpdatePassword } from './pages/UpdatePassword'
import { Profile } from './pages/Profile'
import { Dashboard } from './pages/Dashboard'
import { Organization } from './pages/Organization'
import { UserManagement } from './pages/UserManagement'
import { ChartOfAccounts } from './pages/accounting/ChartOfAccounts'
import { JournalEntries } from './pages/accounting/JournalEntries'
import { Customers } from './pages/receivables/Customers'
import { Invoices } from './pages/receivables/Invoices'
import { Vendors } from './pages/payables/Vendors'
import { Bills } from './pages/payables/Bills'
import { BankAccounts } from './pages/banking/BankAccounts'
import { Reconciliations } from './pages/banking/Reconciliations'
import { Employees } from './pages/payroll/Employees'
import { PayrollRuns } from './pages/payroll/PayrollRuns'
import { Contractors } from './pages/contractors/Contractors'
import { Payouts } from './pages/contractors/Payouts'
import { Cohorts } from './pages/learners/Cohorts'
import { LearnerBilling } from './pages/learners/LearnerBilling'
import { Projects } from './pages/projects/Projects'
import { PurchaseOrders } from './pages/procurement/PurchaseOrders'
import { Budgets } from './pages/planning/Budgets'

function AppContent() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/update-password" element={<UpdatePassword />} />
      <Route path="/" element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="organization" element={<Organization />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="accounting/chart-of-accounts" element={<ChartOfAccounts />} />
        <Route path="accounting/journal-entries" element={<JournalEntries />} />
        <Route path="receivables/customers" element={<Customers />} />
        <Route path="receivables/invoices" element={<Invoices />} />
        <Route path="payables/vendors" element={<Vendors />} />
        <Route path="payables/bills" element={<Bills />} />
        <Route path="banking/accounts" element={<BankAccounts />} />
        <Route path="banking/reconciliations" element={<Reconciliations />} />
        <Route path="payroll/employees" element={<Employees />} />
        <Route path="payroll/runs" element={<PayrollRuns />} />
        <Route path="contractors/directory" element={<Contractors />} />
        <Route path="contractors/payouts" element={<Payouts />} />
        <Route path="learners/cohorts" element={<Cohorts />} />
        <Route path="learners/billing" element={<LearnerBilling />} />
        <Route path="projects/directory" element={<Projects />} />
        <Route path="procurement/purchase-orders" element={<PurchaseOrders />} />
        <Route path="planning/budgets" element={<Budgets />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
