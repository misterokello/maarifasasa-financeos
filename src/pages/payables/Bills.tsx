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
import { Plus, Search, Filter, Wallet, ArrowRight, CheckCircle2, Clock, AlertCircle, History, FileText } from "lucide-react"
import { initialBills, initialVendors, initialBillPayments } from "@/lib/payables-data"
import type { Bill, BillPayment, BillStatus, VendorCategory } from "@/lib/payables-data"
import { Separator } from "@/components/ui/separator"

export function Bills() {
  const [bills, setBills] = React.useState<Bill[]>(initialBills)
  const [payments, setPayments] = React.useState<BillPayment[]>(initialBillPayments)
  const [search, setSearch] = React.useState("")
  const [selectedBill, setSelectedBill] = React.useState<Bill | null>(null)
  const [isDetailOpen, setIsDetailOpen] = React.useState(false)
  const [isBillOpen, setIsBillOpen] = React.useState(false)
  const [isPaymentOpen, setIsPaymentOpen] = React.useState(false)

  // New Bill State
  const [newBill, setNewBill] = React.useState({
    vendorId: "",
    amount: "",
    dueDate: "",
    description: "",
    category: "Software" as VendorCategory
  })

  // New Payment State
  const [newPayment, setNewPayment] = React.useState({
    billId: "",
    amount: "",
    method: "Bank Transfer" as any,
    reference: ""
  })

  const filteredBills = bills.filter(bill => {
    const vendor = initialVendors.find(v => v.id === bill.vendorId)
    return bill.id.toLowerCase().includes(search.toLowerCase()) || 
           vendor?.name.toLowerCase().includes(search.toLowerCase())
  })

  const stats = {
    totalPayable: bills.reduce((sum, b) => sum + b.balance, 0),
    overdue: bills.filter(b => b.status === 'Overdue').reduce((sum, b) => sum + b.balance, 0),
    paidThisMonth: payments.reduce((sum, p) => sum + p.amount, 0),
    billCount: bills.length
  }

  const handleBillClick = (bill: Bill) => {
    setSelectedBill(bill)
    setIsDetailOpen(true)
  }

  const handleRecordBill = () => {
    if (!newBill.vendorId || !newBill.amount || !newBill.dueDate) return
    const bill: Bill = {
      id: `BILL-2026-${100 + bills.length + 1}`,
      vendorId: newBill.vendorId,
      date: new Date().toISOString().split('T')[0],
      dueDate: newBill.dueDate,
      amount: parseFloat(newBill.amount),
      balance: parseFloat(newBill.amount),
      status: 'Pending Approval',
      description: newBill.description,
      category: newBill.category
    }
    setBills([bill, ...bills])
    setIsBillOpen(false)
    setNewBill({ vendorId: "", amount: "", dueDate: "", description: "", category: "Software" })
  }

  const handleRecordPayment = () => {
    if (!newPayment.billId || !newPayment.amount) return
    const amount = parseFloat(newPayment.amount)
    const bill = bills.find(b => b.id === newPayment.billId)
    if (!bill) return

    const pay: BillPayment = {
      id: `BPAY-${payments.length + 100}`,
      billId: newPayment.billId,
      vendorId: bill.vendorId,
      date: new Date().toISOString().split('T')[0],
      amount: amount,
      method: newPayment.method,
      reference: newPayment.reference
    }

    setPayments([pay, ...payments])
    
    // Update bill balance
    setBills(bills.map(b => {
      if (b.id === newPayment.billId) {
        const newBalance = b.balance - amount
        let newStatus: BillStatus = b.status
        if (newBalance <= 0) newStatus = 'Paid'
        else if (newBalance < b.amount) newStatus = 'Partially Paid'
        return { ...b, balance: Math.max(0, newBalance), status: newStatus }
      }
      return b
    }))

    setIsPaymentOpen(false)
    setNewPayment({ billId: "", amount: "", method: "Bank Transfer", reference: "" })
  }

  const getStatusBadge = (status: BillStatus) => {
    switch (status) {
      case 'Paid': return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 rounded-full font-normal"><CheckCircle2 className="mr-1 h-3 w-3" /> Paid</Badge>
      case 'Overdue': return <Badge className="bg-rose-100 text-rose-700 hover:bg-rose-100 rounded-full font-normal"><AlertCircle className="mr-1 h-3 w-3" /> Overdue</Badge>
      case 'Pending Approval': return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 rounded-full font-normal"><Clock className="mr-1 h-3 w-3" /> Pending</Badge>
      case 'Partially Paid': return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 rounded-full font-normal"><History className="mr-1 h-3 w-3" /> Partial</Badge>
      default: return <Badge variant="outline" className="rounded-full font-normal">{status}</Badge>
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Payables</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Bills</h1>
          <p className="text-sm text-muted-foreground">Manage incoming supplier invoices, schedule payments, and control cash outflows.</p>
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
                <DialogDescription>Mark a bill as paid and record the transaction details.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Bill to Pay</Label>
                  <Select value={newPayment.billId} onValueChange={(val) => setNewPayment({...newPayment, billId: val || ""})}>
                    <SelectTrigger><SelectValue placeholder="Select bill" /></SelectTrigger>
                    <SelectContent>
                      {bills.filter(b => b.balance > 0).map(b => (
                        <SelectItem key={b.id} value={b.id}>
                          {b.id} - {initialVendors.find(v => v.id === b.vendorId)?.name} (UGX {b.balance.toLocaleString()})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Payment Amount</Label>
                  <Input 
                    type="number" 
                    placeholder="0.00" 
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({...newPayment, amount: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Payment Method</Label>
                    <Select value={newPayment.method} onValueChange={(val) => setNewPayment({...newPayment, method: val})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                        <SelectItem value="Mobile Money">Mobile Money</SelectItem>
                        <SelectItem value="Cash">Cash</SelectItem>
                        <SelectItem value="Cheque">Cheque</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Ref / Cheque #</Label>
                    <Input 
                      placeholder="e.g. TX-9922" 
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

          <Dialog open={isBillOpen} onOpenChange={setIsBillOpen}>
            <DialogTrigger render={
              <Button className="rounded-full gap-2 bg-primary text-primary-foreground hover:opacity-90 shadow">
                <Plus className="h-4 w-4" /> Record Bill
              </Button>
            } />
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Record New Bill</DialogTitle>
                <DialogDescription>Enter a new invoice received from a supplier.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Vendor</Label>
                  <Select value={newBill.vendorId} onValueChange={(val) => setNewBill({...newBill, vendorId: val || ""})}>
                    <SelectTrigger><SelectValue placeholder="Select vendor" /></SelectTrigger>
                    <SelectContent>
                      {initialVendors.map(v => <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Amount</Label>
                    <Input 
                      type="number" 
                      placeholder="0.00" 
                      value={newBill.amount}
                      onChange={(e) => setNewBill({...newBill, amount: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Due Date</Label>
                    <Input 
                      type="date" 
                      value={newBill.dueDate}
                      onChange={(e) => setNewBill({...newBill, dueDate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Description</Label>
                  <Input 
                    placeholder="Reason for bill" 
                    value={newBill.description}
                    onChange={(e) => setNewBill({...newBill, description: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleRecordBill} className="w-full">Save Bill</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Total Payable</div>
            <div className="text-2xl font-bold tracking-tight">UGX {stats.totalPayable.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Overdue</div>
            <div className="text-2xl font-bold tracking-tight text-rose-600">UGX {stats.overdue.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Paid (M-T-D)</div>
            <div className="text-2xl font-bold tracking-tight text-emerald-600">UGX {stats.paidThisMonth.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardContent className="pt-6">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Active Bills</div>
            <div className="text-2xl font-bold tracking-tight text-slate-600">{stats.billCount}</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search bills by ID or vendor..." 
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
              <TableHead className="w-[150px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">Bill #</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Vendor</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Due Date</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Amount</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center">Status</TableHead>
              <TableHead className="py-4 pr-6"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBills.map((bill) => {
              const vendor = initialVendors.find(v => v.id === bill.vendorId)
              return (
                <TableRow 
                  key={bill.id} 
                  className="hover:bg-secondary/10 transition-colors border-b border-border/20 cursor-pointer group"
                  onClick={() => handleBillClick(bill)}
                >
                  <TableCell className="py-4 pl-6 font-mono text-sm">{bill.id}</TableCell>
                  <TableCell className="py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{vendor?.name}</span>
                      <span className="text-[11px] text-muted-foreground">{bill.description}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-sm text-muted-foreground">{bill.dueDate}</TableCell>
                  <TableCell className="py-4 text-right font-medium text-sm">
                    UGX {bill.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    {getStatusBadge(bill.status)}
                  </TableCell>
                  <TableCell className="py-4 text-right pr-6">
                    <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent className="sm:max-w-xl">
          {selectedBill && (
            <div className="space-y-8">
              <SheetHeader>
                <div className="flex items-center gap-2 mb-2">
                  {getStatusBadge(selectedBill.status)}
                  <span className="text-xs text-muted-foreground">Recorded on {selectedBill.date}</span>
                </div>
                <SheetTitle className="text-2xl font-bold tracking-tight">{selectedBill.id}</SheetTitle>
                <SheetDescription>
                  Payable to {initialVendors.find(v => v.id === selectedBill.vendorId)?.name}
                </SheetDescription>
              </SheetHeader>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Balance Due</p>
                  <p className="text-2xl font-bold text-foreground">UGX {selectedBill.balance.toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Due Date</p>
                  <p className="text-sm font-medium">{selectedBill.dueDate}</p>
                </div>
              </div>

              <Separator className="bg-border/40" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">Payment History</h4>
                  <History className="h-4 w-4 text-muted-foreground/40" />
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
                      {payments.filter(p => p.billId === selectedBill.id).map((pay) => (
                        <TableRow key={pay.id}>
                          <TableCell className="py-3 text-xs">{pay.date}</TableCell>
                          <TableCell className="py-3 text-xs">{pay.method}</TableCell>
                          <TableCell className="text-right text-xs font-mono font-medium">
                            UGX {pay.amount.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                      {payments.filter(p => p.billId === selectedBill.id).length === 0 && (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center py-8 text-xs text-muted-foreground italic">
                            No payments made for this bill yet.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6">
                <Button variant="outline" className="rounded-full gap-2"><FileText className="h-4 w-4" /> View Original</Button>
                {selectedBill.balance > 0 && (
                  <Button 
                    className="rounded-full px-8"
                    onClick={() => {
                      setNewPayment({ ...newPayment, billId: selectedBill.id, amount: selectedBill.balance.toString() })
                      setIsDetailOpen(false)
                      setIsPaymentOpen(true)
                    }}
                  >
                    Pay Bill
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
