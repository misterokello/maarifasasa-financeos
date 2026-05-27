import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar"
import {
  Building, LayoutDashboard, Users, BookOpen, FileText, Briefcase, Receipt, 
  Store, CreditCard, Landmark, Wallet, Banknote, HardHat, GraduationCap, 
  FolderKanban, ShoppingCart, Target, Bell, LogOut, User as UserIcon, Settings
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/auth-context"

export function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const isActive = (path: string) => location.pathname === path

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <SidebarMenuItem>
      <Link to={to}>
        <SidebarMenuButton 
          isActive={isActive(to)}
          className={`w-full justify-start gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
            isActive(to) 
            ? "bg-primary/5 text-primary font-semibold shadow-sm" 
            : "text-muted-foreground hover:text-foreground hover:bg-secondary/10"
          }`}
        >
          <Icon className={`h-4 w-4 ${isActive(to) ? "text-primary" : "text-muted-foreground/70"}`} />
          <span className="text-sm">{label}</span>
        </SidebarMenuButton>
      </Link>
    </SidebarMenuItem>
  )

  const CategoryLabel = ({ children }: { children: string }) => (
    <div className="px-4 py-3 mt-4 first:mt-2">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground/60 select-none">
        {children}
      </h3>
    </div>
  )

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background font-sans selection:bg-primary/10 selection:text-primary">
        <Sidebar className="border-r border-border/40 bg-[#fdfdfd]">
          <SidebarHeader className="h-16 flex items-center px-6 border-b border-border/40">
            <Link to="/" className="flex items-center transition-opacity hover:opacity-80">
              <img src="/logo.png" alt="Maarifasasa" className="h-7 w-auto" />
            </Link>
          </SidebarHeader>
          <SidebarContent className="px-2 pb-10">
            <SidebarMenu className="gap-0.5">
              <CategoryLabel>Main</CategoryLabel>
              <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
              <NavItem to="/organization" icon={Building} label="Organization" />
              <NavItem to="/users" icon={Users} label="Users & Roles" />

              <CategoryLabel>Accounting</CategoryLabel>
              <NavItem to="/accounting/chart-of-accounts" icon={BookOpen} label="Chart of Accounts" />
              <NavItem to="/accounting/journal-entries" icon={FileText} label="Journal Entries" />

              <CategoryLabel>Receivables</CategoryLabel>
              <NavItem to="/receivables/customers" icon={Briefcase} label="Customers" />
              <NavItem to="/receivables/invoices" icon={Receipt} label="Invoices" />
              <NavItem to="/learners/billing" icon={GraduationCap} label="Learner Billing" />

              <CategoryLabel>Payables</CategoryLabel>
              <NavItem to="/payables/vendors" icon={Store} label="Vendors" />
              <NavItem to="/payables/bills" icon={CreditCard} label="Bills" />

              <CategoryLabel>Treasury</CategoryLabel>
              <NavItem to="/banking/accounts" icon={Landmark} label="Bank Accounts" />
              <NavItem to="/banking/reconciliations" icon={Wallet} label="Reconciliations" />

              <CategoryLabel>Workforce</CategoryLabel>
              <NavItem to="/payroll/employees" icon={Users} label="Employees" />
              <NavItem to="/payroll/runs" icon={Banknote} label="Payroll Runs" />
              <NavItem to="/contractors/directory" icon={HardHat} label="Contractors" />
              <NavItem to="/contractors/payouts" icon={FileText} label="Payouts" />

              <CategoryLabel>Operations</CategoryLabel>
              <NavItem to="/projects/directory" icon={FolderKanban} label="Projects Finance" />
              <NavItem to="/procurement/purchase-orders" icon={ShoppingCart} label="Purchase Orders" />
              <NavItem to="/planning/budgets" icon={Target} label="Budgets & Assets" />
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <main className="flex-1 flex flex-col bg-background">
          <header className="sticky top-0 z-50 h-16 border-b border-border/40 flex items-center px-8 justify-between bg-background/80 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center lg:hidden">
                <img src="/logo.png" alt="Maarifasasa" className="h-6 w-auto" />
              </Link>
              <div className="hidden lg:flex items-center gap-2">
                <div className="h-4 w-[1px] bg-border/60 mx-2" />
                <span className="text-sm font-semibold tracking-tight text-foreground/80 capitalize">
                  {location.pathname === '/' ? 'Dashboard' : location.pathname.split('/').pop()?.replace(/-/g, ' ')}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative group">
                <Bell className="h-5 w-5 transition-transform group-hover:rotate-12" />
                <span className="absolute top-2 right-2 h-1.5 w-1.5 bg-primary rounded-full ring-2 ring-background" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger className="relative h-9 w-9 rounded-full focus:outline-none flex items-center justify-center hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer">
                  <Avatar className="h-9 w-9 border border-border/40">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-primary/5 text-primary font-bold text-xs uppercase">
                      {(user?.name ?? 'User').split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 mt-2" align="end">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                          <p className="text-sm font-semibold leading-none">{user?.name}</p>
                          <p className="text-[11px] leading-none text-muted-foreground">{user?.email}</p>
                        </div>
                      </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/profile')} className="cursor-pointer">
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} variant="destructive" className="font-medium cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <div className="flex-1 p-8 overflow-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
