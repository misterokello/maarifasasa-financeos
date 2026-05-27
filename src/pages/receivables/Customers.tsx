import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Card, 
  CardContent 
} from "@/components/ui/card"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Plus, Search, Filter, MoreHorizontal } from "lucide-react"
import { initialCustomers } from "@/lib/receivables-data"
import type { Customer } from "@/lib/receivables-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Customers() {
  const [customers, setCustomers] = React.useState<Customer[]>(initialCustomers)
  const [search, setSearch] = React.useState("")
  const [isAddOpen, setIsAddOpen] = React.useState(false)
  const [newCust, setNewCust] = React.useState({ name: "", email: "", category: "Enterprise" as any })

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  )

  const addCustomer = () => {
    if (!newCust.name || !newCust.email) return
    const cust: Customer = {
      id: `CUST-${Date.now().toString().slice(-3)}`,
      name: newCust.name,
      email: newCust.email,
      phone: "-",
      address: "-",
      status: "Active",
      totalInvoiced: 0,
      balance: 0,
      category: newCust.category
    }
    setCustomers([cust, ...customers])
    setIsAddOpen(false)
    setNewCust({ name: "", email: "", category: "Enterprise" })
  }



  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Receivables</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Customers</h1>
          <p className="text-sm text-muted-foreground">Manage your client relationships, billing details, and outstanding balances.</p>
        </div>

        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 rounded-full px-6 gap-2 bg-primary text-primary-foreground hover:opacity-90 shadow">
            <Plus className="h-4 w-4" /> Add Customer
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>New Customer</DialogTitle>
              <DialogDescription>
                Create a new customer profile for invoicing and tracking.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Legal Name</Label>
                <Input 
                  id="name" 
                  placeholder="e.g. Acme Corp" 
                  value={newCust.name}
                  onChange={(e) => setNewCust({...newCust, name: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Billing Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="finance@acme.com" 
                  value={newCust.email}
                  onChange={(e) => setNewCust({...newCust, email: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select value={newCust.category} onValueChange={(val) => setNewCust({...newCust, category: val as any})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                    <SelectItem value="Startup">Startup</SelectItem>
                    <SelectItem value="NGO">NGO</SelectItem>
                    <SelectItem value="Learner">Learner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={addCustomer} className="w-full">Create Customer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="mercury-card border-none shadow-none bg-secondary/20">
          <CardContent className="pt-6">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Total Receivables</div>
            <div className="text-2xl font-bold tracking-tight">UGX 16.5M</div>
            <p className="text-[10px] text-muted-foreground mt-1">Across {customers.length} active customers</p>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/20">
          <CardContent className="pt-6">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Average Payment Time</div>
            <div className="text-2xl font-bold tracking-tight">14 Days</div>
            <p className="text-[10px] text-emerald-600 font-medium mt-1">↓ 2 days from last month</p>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/20">
          <CardContent className="pt-6">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Overdue Amount</div>
            <div className="text-2xl font-bold tracking-tight text-rose-600">UGX 1.5M</div>
            <p className="text-[10px] text-muted-foreground mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search customers..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
          />
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <div className="mercury-card bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-secondary/20">
            <TableRow className="hover:bg-transparent border-b border-border/40">
              <TableHead className="w-[300px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">Customer</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Balance</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center">Status</TableHead>
              <TableHead className="py-4 pr-6"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.map((cust) => (
              <TableRow key={cust.id} className="hover:bg-secondary/10 transition-colors border-b border-border/20 group">
                <TableCell className="py-4 pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border">
                      <AvatarFallback className="bg-secondary text-foreground text-xs font-medium uppercase">
                        {cust.name.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{cust.name}</span>
                      <span className="text-xs text-muted-foreground">{cust.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <Badge variant="outline" className="font-normal border-border/60">{cust.category}</Badge>
                </TableCell>
                <TableCell className="py-4 text-right font-medium">
                  <div className="flex flex-col">
                    <span>UGX {cust.balance.toLocaleString()}</span>
                    <span className="text-[10px] text-muted-foreground">Owed</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 text-center">
                  <Badge 
                    variant={cust.status === 'Active' ? "default" : "secondary"} 
                    className={`rounded-full font-normal ${cust.status === 'Active' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-100'}`}
                  >
                    {cust.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 text-right pr-6">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
