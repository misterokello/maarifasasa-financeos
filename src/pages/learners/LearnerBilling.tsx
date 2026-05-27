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
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle 
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, Filter, Receipt, Wallet, ArrowRight, CheckCircle2, Clock, AlertCircle, History } from "lucide-react"
import { initialInvoices, initialLearners, initialPayments } from "@/lib/learner-data"
import type { LearnerInvoice, LearnerPayment, InvoiceStatus, PaymentMethod } from "@/lib/learner-data"
import { Separator } from "@/components/ui/separator"

export function LearnerBilling() {
  const [invoices, setInvoices] = React.useState<LearnerInvoice[]>(initialInvoices)
  const [payments, setPayments] = React.useState<LearnerPayment[]>(initialPayments)
  const [search, setSearch] = React.useState("")
  const [selectedInvoice, setSelectedInvoice] = React.useState<LearnerInvoice | null>(null)
  const [isDetailOpen, setIsDetailOpen] = React.useState(false)
  const [isInvoiceOpen, setIsInvoiceOpen] = React.useState(false)
  const [isPaymentOpen, setIsPaymentOpen] = React.useState(false)

  // New Invoice State
  const [newInvoice, setNewInvoice] = React.useState({
    learnerId: "",
    amount: "",
    dueDate: "",
    description: "Term Fees"
  })

  // New Payment State
  const [newPayment, setNewPayment] = React.useState({
    invoiceId: "",
    amount: "",
    method: "Bank Transfer" as PaymentMethod,
    reference: ""
  })

  const filteredInvoices = invoices.filter(inv => {
    const learner = initialLearners.find(l => l.id === inv.learnerId)
    return inv.id.toLowerCase().includes(search.toLowerCase()) || 
           learner?.name.toLowerCase().includes(search.toLowerCase())
  })

  const stats = {
    totalBilled: invoices.reduce((sum, inv) => sum + inv.amount, 0),
    totalCollected: invoices.reduce((sum, inv) => sum + (inv.amount - inv.balance), 0),
    outstanding: invoices.reduce((sum, inv) => sum + inv.balance, 0),
    collectionRate: 0
  }
  stats.collectionRate = Math.round((stats.totalCollected / stats.totalBilled) * 100) || 0

  const handleInvoiceClick = (invoice: LearnerInvoice) => {
    setSelectedInvoice(invoice)
    setIsDetailOpen(true)
  }

  const handleGenerateInvoice = () => {
    if (!newInvoice.learnerId || !newInvoice.amount || !newInvoice.dueDate) return
    
    const learner = initialLearners.find(l => l.id === newInvoice.learnerId)
    const inv: LearnerInvoice = {
      id: `LB-${1000 + invoices.length + 1}`,
      learnerId: newInvoice.learnerId,
      cohortId: learner?.cohortId || "",
      date: new Date().toISOString().split('T')[0],
      dueDate: newInvoice.dueDate,
      amount: parseFloat(newInvoice.amount),
      balance: parseFloat(newInvoice.amount),
      status: 'Unpaid',
      description: newInvoice.description
    }
    
    setInvoices([inv, ...invoices])
    setIsInvoiceOpen(false)
    setNewInvoice({ learnerId: "", amount: "", dueDate: "", description: "Term Fees" })
  }

  const handleRecordPayment = () => {
    if (!newPayment.invoiceId || !newPayment.amount) return
    
    const amount = parseFloat(newPayment.amount)
    const invoice = invoices.find(inv => inv.id === newPayment.invoiceId)
    if (!invoice) return

    const pay: LearnerPayment = {
      id: `PAY-${payments.length + 100}`,
      invoiceId: newPayment.invoiceId,
      learnerId: invoice.learnerId,
      date: new Date().toISOString().split('T')[0],
      amount: amount,
      method: newPayment.method,
      reference: newPayment.reference
    }

    setPayments([pay, ...payments])
    
    // Update invoice balance
    setInvoices(invoices.map(inv => {
      if (inv.id === newPayment.invoiceId) {
        const newBalance = inv.balance - amount
        let newStatus: InvoiceStatus = inv.status
        if (newBalance <= 0) newStatus = 'Paid'
        else if (newBalance < inv.amount) newStatus = 'Partially Paid'
        return { ...inv, balance: Math.max(0, newBalance), status: newStatus }
      }
      return inv
    }))

    setIsPaymentOpen(false)
    setNewPayment({ invoiceId: "", amount: "", method: "Bank Transfer", reference: "" })
  }

  const getStatusBadge = (status: InvoiceStatus) => {
    switch (status) {
      case 'Paid': return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 rounded-full font-normal"><CheckCircle2 className="mr-1 h-3 w-3" /> Paid</Badge>
      case 'Unpaid': return <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 rounded-full font-normal"><Clock className="mr-1 h-3 w-3" /> Unpaid</Badge>
      case 'Overdue': return <Badge className="bg-rose-100 text-rose-700 hover:bg-rose-100 rounded-full font-normal"><AlertCircle className="mr-1 h-3 w-3" /> Overdue</Badge>
      case 'Partially Paid': return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 rounded-full font-normal"><History className="mr-1 h-3 w-3" /> Partial</Badge>
      default: return <Badge variant="outline" className="rounded-full font-normal">{status}</Badge>
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Accounting</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Learner Billing</h1>
          <p className="text-sm text-muted-foreground">Automate fee collection, track installments, and manage scholarship allocations.</p>
        </div>

        <div className="flex items-center gap-3">
          <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
            <DialogTrigger render={
              <Button variant="outline" className="rounded-full gap-2 border-border/40">
                <Wallet className="h-4 w-4" /> Record Payment
              </Button>
            } />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Record Payment</DialogTitle>
                <DialogDescription>Apply a payment to a learner's outstanding invoice.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Invoice</Label>
                  <Select value={newPayment.invoiceId} onValueChange={(val) => setNewPayment({...newPayment, invoiceId: val || ""})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select invoice" />
                    </SelectTrigger>
                    <SelectContent>
                      {invoices.filter(i => i.balance > 0).map(inv => (
                        <SelectItem key={inv.id} value={inv.id}>
                          {inv.id} - {initialLearners.find(l => l.id === inv.learnerId)?.name} (UGX {inv.balance.toLocaleString()})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Amount Received</Label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 500000" 
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({...newPayment, amount: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Method</Label>
                    <Select value={newPayment.method} onValueChange={(val) => setNewPayment({...newPayment, method: val as PaymentMethod})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                        <SelectItem value="Mobile Money">Mobile Money</SelectItem>
                        <SelectItem value="Cash">Cash</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Reference</Label>
                    <Input 
                      placeholder="Ref#" 
                      value={newPayment.reference}
                      onChange={(e) => setNewPayment({...newPayment, reference: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleRecordPayment} className="w-full">Post Payment</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isInvoiceOpen} onOpenChange={setIsInvoiceOpen}>
            <DialogTrigger render={
              <Button className="rounded-full gap-2 bg-primary text-primary-foreground hover:opacity-90 shadow">
                <Plus className="h-4 w-4" /> New Invoice
              </Button>
            } />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Generate Invoice</DialogTitle>
                <DialogDescription>Create a new billing entry for a learner or cohort.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Learner</Label>
                  <Select value={newInvoice.learnerId} onValueChange={(val) => setNewInvoice({...newInvoice, learnerId: val || ""})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select learner" />
                    </SelectTrigger>
                    <SelectContent>
                      {initialLearners.map(l => <SelectItem key={l.id} value={l.id}>{l.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Amount</Label>
                    <Input 
                      type="number" 
                      placeholder="0.00" 
                      value={newInvoice.amount}
                      onChange={(e) => setNewInvoice({...newInvoice, amount: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Due Date</Label>
                    <Input 
                      type="date" 
                      value={newInvoice.dueDate}
                      onChange={(e) => setNewInvoice({...newInvoice, dueDate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Description</Label>
                  <Input 
                    value={newInvoice.description}
                    onChange={(e) => setNewInvoice({...newInvoice, description: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleGenerateInvoice} className="w-full">Create Invoice</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Total Billed</div>
            <div className="text-2xl font-bold tracking-tight">UGX {stats.totalBilled.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Collections</div>
            <div className="text-2xl font-bold tracking-tight text-emerald-600">UGX {stats.totalCollected.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Outstanding</div>
            <div className="text-2xl font-bold tracking-tight text-rose-600">UGX {stats.outstanding.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Collection Rate</div>
            <div className="text-2xl font-bold tracking-tight">{stats.collectionRate}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by ID or learner name..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
          />
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-transparent h-auto p-0 gap-8 mb-6 border-b border-border/40 w-full justify-start rounded-none">
          <TabsTrigger value="all" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-0 pb-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground transition-all">All Invoices</TabsTrigger>
          <TabsTrigger value="pending" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-0 pb-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground transition-all">Pending & Overdue</TabsTrigger>
          <TabsTrigger value="paid" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-0 pb-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground transition-all">Fully Paid</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-0 focus-visible:outline-none">
          <div className="mercury-card bg-card overflow-hidden">
            <Table>
              <TableHeader className="bg-secondary/20">
                <TableRow className="hover:bg-transparent border-b border-border/40">
                  <TableHead className="w-[120px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">ID</TableHead>
                  <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Learner</TableHead>
                  <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Amount</TableHead>
                  <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Balance</TableHead>
                  <TableHead className="py-4 pr-6"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((inv) => {
                  const learner = initialLearners.find(l => l.id === inv.learnerId)
                  return (
                    <TableRow 
                      key={inv.id} 
                      className="hover:bg-secondary/10 transition-colors border-b border-border/20 cursor-pointer group"
                      onClick={() => handleInvoiceClick(inv)}
                    >
                      <TableCell className="py-4 pl-6 font-mono text-sm">{inv.id}</TableCell>
                      <TableCell className="py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-sm">{learner?.name}</span>
                          <span className="text-[11px] text-muted-foreground">{inv.description}</span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">{getStatusBadge(inv.status)}</TableCell>
                      <TableCell className="py-4 text-right text-sm">UGX {inv.amount.toLocaleString()}</TableCell>
                      <TableCell className="py-4 text-right text-sm font-semibold">UGX {inv.balance.toLocaleString()}</TableCell>
                      <TableCell className="py-4 text-right pr-6">
                        <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>

      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent className="sm:max-w-xl">
          {selectedInvoice && (
            <div className="space-y-8">
              <SheetHeader>
                <div className="flex items-center gap-2 mb-2">
                  {getStatusBadge(selectedInvoice.status)}
                  <span className="text-xs text-muted-foreground">Issued on {selectedInvoice.date}</span>
                </div>
                <SheetTitle className="text-2xl font-bold tracking-tight">{selectedInvoice.id}</SheetTitle>
                <SheetDescription>
                  Billing for {initialLearners.find(l => l.id === selectedInvoice.learnerId)?.name}
                </SheetDescription>
              </SheetHeader>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Balance Due</p>
                  <p className="text-2xl font-bold text-foreground">UGX {selectedInvoice.balance.toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Due Date</p>
                  <p className="text-sm font-medium">{selectedInvoice.dueDate}</p>
                </div>
              </div>

              <Separator className="bg-border/40" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">Payment History</h4>
                  <Receipt className="h-4 w-4 text-muted-foreground/40" />
                </div>
                <div className="rounded-lg border border-border/40 overflow-hidden">
                  <Table>
                    <TableHeader className="bg-secondary/10">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="text-[10px] uppercase font-bold">Date</TableHead>
                        <TableHead className="text-[10px] uppercase font-bold">Method</TableHead>
                        <TableHead className="text-right text-[10px] uppercase font-bold">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payments.filter(p => p.invoiceId === selectedInvoice.id).map((pay) => (
                        <TableRow key={pay.id}>
                          <TableCell className="py-3 text-xs">{pay.date}</TableCell>
                          <TableCell className="py-3 text-xs">{pay.method}</TableCell>
                          <TableCell className="text-right text-xs font-mono font-medium">
                            UGX {pay.amount.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                      {payments.filter(p => p.invoiceId === selectedInvoice.id).length === 0 && (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center py-8 text-xs text-muted-foreground italic">
                            No payments recorded yet.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6">
                <Button variant="outline" className="rounded-full">Download Receipt</Button>
                {selectedInvoice.balance > 0 && (
                  <Button 
                    className="rounded-full px-8"
                    onClick={() => {
                      setNewPayment({ ...newPayment, invoiceId: selectedInvoice.id, amount: selectedInvoice.balance.toString() })
                      setIsDetailOpen(false)
                      setIsPaymentOpen(true)
                    }}
                  >
                    Pay Balance
                  </Button>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
