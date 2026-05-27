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
import { Card, CardContent } from "@/components/ui/card"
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
import { Plus, Search, Filter, Mail, MoreHorizontal } from "lucide-react"
import { initialVendors } from "@/lib/payables-data"
import type { Vendor, VendorCategory } from "@/lib/payables-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Vendors() {
  const [vendors, setVendors] = React.useState<Vendor[]>(initialVendors)
  const [search, setSearch] = React.useState("")
  const [isAddOpen, setIsAddOpen] = React.useState(false)
  const [newVendor, setNewVendor] = React.useState({
    name: "",
    email: "",
    phone: "",
    category: "Software" as VendorCategory,
    contactPerson: ""
  })

  const categories: VendorCategory[] = ['Software', 'Internet', 'Hardware', 'Office Supplies', 'Consulting', 'Utilities', 'Rent']

  const filteredVendors = vendors.filter(v => 
    v.name.toLowerCase().includes(search.toLowerCase()) || 
    v.contactPerson.toLowerCase().includes(search.toLowerCase())
  )

  const stats = {
    totalVendors: vendors.length,
    activeVendors: vendors.filter(v => v.status === 'Active').length,
    totalOwed: vendors.reduce((sum, v) => sum + v.balance, 0),
    avgOwed: Math.round(vendors.reduce((sum, v) => sum + v.balance, 0) / vendors.length)
  }

  const handleAddVendor = () => {
    if (!newVendor.name || !newVendor.email) return
    const v: Vendor = {
      id: `VEND-${100 + vendors.length + 1}`,
      ...newVendor,
      status: 'Active',
      balance: 0,
      address: 'TBD'
    }
    setVendors([v, ...vendors])
    setIsAddOpen(false)
    setNewVendor({ name: "", email: "", phone: "", category: "Software", contactPerson: "" })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Payables</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Vendors</h1>
          <p className="text-sm text-muted-foreground">Centralize supplier management, maintain relationships, and track total liabilities.</p>
        </div>

        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger render={
            <Button className="rounded-full gap-2 bg-primary text-primary-foreground hover:opacity-90 shadow">
              <Plus className="h-4 w-4" /> Add Vendor
            </Button>
          } />
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>New Vendor</DialogTitle>
              <DialogDescription>Create a new supplier profile to manage billing and payments.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Vendor Name</Label>
                <Input 
                  placeholder="e.g. Uganda Baati" 
                  value={newVendor.name}
                  onChange={(e) => setNewVendor({...newVendor, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Category</Label>
                  <Select value={newVendor.category} onValueChange={(val) => setNewVendor({...newVendor, category: val as VendorCategory})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Primary Contact</Label>
                  <Input 
                    placeholder="Contact person" 
                    value={newVendor.contactPerson}
                    onChange={(e) => setNewVendor({...newVendor, contactPerson: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input 
                    type="email" 
                    placeholder="vendor@example.com" 
                    value={newVendor.email}
                    onChange={(e) => setNewVendor({...newVendor, email: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Phone</Label>
                  <Input 
                    placeholder="+256..." 
                    value={newVendor.phone}
                    onChange={(e) => setNewVendor({...newVendor, phone: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddVendor} className="w-full">Create Vendor</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Total Vendors</div>
            <div className="text-2xl font-bold tracking-tight">{stats.totalVendors}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Active</div>
            <div className="text-2xl font-bold tracking-tight text-emerald-600">{stats.activeVendors}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Total Payables</div>
            <div className="text-2xl font-bold tracking-tight text-rose-600">UGX {stats.totalOwed.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Avg. Balance</div>
            <div className="text-2xl font-bold tracking-tight text-slate-600">UGX {stats.avgOwed.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name or contact..." 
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
              <TableHead className="w-[300px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">Vendor</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Contact</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Balance</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center">Status</TableHead>
              <TableHead className="py-4 pr-6"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVendors.map((vendor) => (
              <TableRow key={vendor.id} className="hover:bg-secondary/10 transition-colors border-b border-border/20 group">
                <TableCell className="py-4 pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-border/60">
                      <AvatarFallback className="bg-secondary text-foreground text-xs font-medium uppercase">
                        {vendor.name.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{vendor.name}</span>
                      <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Mail className="h-2.5 w-2.5" /> {vendor.email}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <Badge variant="outline" className="font-normal border-border/60">{vendor.category}</Badge>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{vendor.contactPerson}</span>
                    <span className="text-xs text-muted-foreground">{vendor.phone}</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 text-right font-semibold text-sm">
                  UGX {vendor.balance.toLocaleString()}
                </TableCell>
                <TableCell className="py-4 text-center">
                  <div className="flex justify-center">
                    <div className={`h-2 w-2 rounded-full ${vendor.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  </div>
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
