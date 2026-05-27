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
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle 
} from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Plus, Search, Filter, ArrowRight, Download, Send } from "lucide-react"
import { initialInvoices, initialCustomers } from "@/lib/receivables-data"
import type { Invoice } from "@/lib/receivables-data"

export function Invoices() {
  const [invoices] = React.useState<Invoice[]>(initialInvoices)
  const [search, setSearch] = React.useState("")
  const [selectedInvoice, setSelectedInvoice] = React.useState<Invoice | null>(null)
  const [isDetailOpen, setIsDetailOpen] = React.useState(false)
  const [isCreateOpen, setIsCreateOpen] = React.useState(false)

  const filteredInvoices = invoices.filter(inv => 
    inv.id.toLowerCase().includes(search.toLowerCase()) || 
    inv.customerName.toLowerCase().includes(search.toLowerCase())
  )

  const handleInvoiceClick = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setIsDetailOpen(true)
  }

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-emerald-100 text-emerald-700 border-emerald-200'
      case 'Sent': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'Overdue': return 'bg-rose-100 text-rose-700 border-rose-200'
      case 'Draft': return 'bg-slate-100 text-slate-700 border-slate-200'
      default: return ''
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Receivables</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Invoices</h1>
          <p className="text-sm text-muted-foreground">Issue invoices, track payments, and manage your incoming cashflow.</p>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 rounded-full px-6 gap-2 bg-primary text-primary-foreground hover:opacity-90 shadow">
            <Plus className="h-4 w-4" /> Create Invoice
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px]">
            <DialogHeader>
              <DialogTitle>Create New Invoice</DialogTitle>
              <DialogDescription>
                Select a customer and add line items to generate a new invoice.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="customer">Customer</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select customer" />
                    </SelectTrigger>
                    <SelectContent>
                      {initialCustomers.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input id="dueDate" type="date" />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  <div className="col-span-6">Description</div>
                  <div className="col-span-2 text-right">Qty</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>
                <div className="grid grid-cols-12 gap-2 items-center">
                  <div className="col-span-6">
                    <Input className="h-8 text-xs" placeholder="e.g. Monthly Consulting" />
                  </div>
                  <div className="col-span-2">
                    <Input className="h-8 text-xs text-right" type="number" defaultValue="1" />
                  </div>
                  <div className="col-span-2">
                    <Input className="h-8 text-xs text-right" placeholder="0.00" />
                  </div>
                  <div className="col-span-2 text-right text-xs font-medium">
                    0.00
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-primary text-xs h-7 px-2">
                  <Plus className="h-3 w-3 mr-1" /> Add Line Item
                </Button>
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Save as Draft</Button>
              <Button onClick={() => setIsCreateOpen(false)}>Create & Send</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search invoices..." 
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
              <TableHead className="w-[150px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">Invoice #</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Customer</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Due Date</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Amount</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center">Status</TableHead>
              <TableHead className="py-4 pr-6"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.map((inv) => (
              <TableRow 
                key={inv.id} 
                className="hover:bg-secondary/10 transition-colors border-b border-border/20 cursor-pointer group"
                onClick={() => handleInvoiceClick(inv)}
              >
                <TableCell className="py-4 pl-6 font-mono text-sm">{inv.id}</TableCell>
                <TableCell className="py-4">
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">{inv.customerName}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Issued {inv.date}</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 text-sm text-muted-foreground">
                  {inv.dueDate}
                </TableCell>
                <TableCell className="py-4 text-right font-medium">
                  UGX {inv.total.toLocaleString()}
                </TableCell>
                <TableCell className="py-4 text-center">
                  <Badge variant="outline" className={`rounded-full font-normal border-none ${getStatusStyle(inv.status)}`}>
                    {inv.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 text-right pr-6">
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent className="sm:max-w-xl">
          {selectedInvoice && (
            <div className="space-y-8">
              <SheetHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className={`rounded-full font-normal border-none ${getStatusStyle(selectedInvoice.status)}`}>
                    {selectedInvoice.status}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Download className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Send className="h-4 w-4" /></Button>
                  </div>
                </div>
                <SheetTitle className="text-3xl font-bold tracking-tight">{selectedInvoice.id}</SheetTitle>
                <SheetDescription>Invoiced to {selectedInvoice.customerName}</SheetDescription>
              </SheetHeader>

              <div className="grid grid-cols-2 gap-8 py-6 border-y border-border/40">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Issue Date</p>
                  <p className="text-sm font-medium">{selectedInvoice.date}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Due Date</p>
                  <p className="text-sm font-medium text-rose-600">{selectedInvoice.dueDate}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Invoice Items</h4>
                <div className="space-y-3">
                  {selectedInvoice.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-start text-sm py-2 border-b border-border/20">
                      <div className="flex flex-col">
                        <span className="font-medium">{item.description}</span>
                        <span className="text-xs text-muted-foreground">{item.quantity} x UGX {item.unitPrice.toLocaleString()}</span>
                      </div>
                      <span className="font-semibold">UGX {item.amount.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>UGX {selectedInvoice.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>VAT (18%)</span>
                  <span>UGX {selectedInvoice.tax.toLocaleString()}</span>
                </div>
                <Separator className="bg-border/40" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount</span>
                  <span>UGX {selectedInvoice.total.toLocaleString()}</span>
                </div>
              </div>

              {selectedInvoice.status !== 'Paid' && (
                <div className="pt-6">
                  <Button className="w-full rounded-full h-12 text-base shadow-lg shadow-primary/10">Record Payment</Button>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
