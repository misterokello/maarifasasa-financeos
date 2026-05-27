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
import { Separator } from "@/components/ui/separator"
import { Plus, Search, Filter, Calendar, ArrowRight, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import { initialJournalEntries, initialAccounts } from "@/lib/accounting-data"
import type { JournalEntry } from "@/lib/accounting-data"

export function JournalEntries() {
  const [entries] = React.useState<JournalEntry[]>(initialJournalEntries)
  const [search, setSearch] = React.useState("")
  const [selectedEntry, setSelectedEntry] = React.useState<JournalEntry | null>(null)
  const [isDetailOpen, setIsDetailOpen] = React.useState(false)
  const [isNewOpen, setIsNewOpen] = React.useState(false)

  const filteredEntries = entries.filter(en => 
    en.reference.toLowerCase().includes(search.toLowerCase()) || 
    en.id.toLowerCase().includes(search.toLowerCase())
  )

  const handleEntryClick = (entry: JournalEntry) => {
    setSelectedEntry(entry)
    setIsDetailOpen(true)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Posted': return <CheckCircle2 className="h-3 w-3 text-emerald-500" />
      case 'Draft': return <Clock className="h-3 w-3 text-amber-500" />
      default: return <AlertCircle className="h-3 w-3 text-slate-400" />
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Accounting</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Journal Entries</h1>
          <p className="text-sm text-muted-foreground">Record and review manual adjustments to the general ledger.</p>
        </div>

        <Dialog open={isNewOpen} onOpenChange={setIsNewOpen}>
          <DialogTrigger className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 rounded-full px-6 gap-2 bg-primary text-primary-foreground hover:opacity-90 shadow">
            <Plus className="h-4 w-4" /> New Journal Entry
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>New Manual Journal</DialogTitle>
              <DialogDescription>
                Ensure debits and credits are balanced before posting.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="ref">Reference</Label>
                  <Input id="ref" placeholder="e.g. ADJ-001" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="desc">Description</Label>
                <Input id="desc" placeholder="Reason for adjustment" />
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <div className="col-span-6">Account</div>
                  <div className="col-span-3 text-right">Debit</div>
                  <div className="col-span-3 text-right">Credit</div>
                </div>
                {/* Simplified 2-line entry for demo */}
                <div className="grid grid-cols-12 gap-2">
                  <div className="col-span-6">
                    <Select defaultValue={initialAccounts[0].code}>
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {initialAccounts.map(a => <SelectItem key={a.code} value={a.code}>{a.code} - {a.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-3">
                    <Input className="h-8 text-xs text-right" placeholder="0.00" />
                  </div>
                  <div className="col-span-3">
                    <Input className="h-8 text-xs text-right" placeholder="0.00" />
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <div className="col-span-6">
                    <Select defaultValue={initialAccounts[1].code}>
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {initialAccounts.map(a => <SelectItem key={a.code} value={a.code}>{a.code} - {a.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-3">
                    <Input className="h-8 text-xs text-right" placeholder="0.00" />
                  </div>
                  <div className="col-span-3">
                    <Input className="h-8 text-xs text-right" placeholder="0.00" />
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsNewOpen(false)}>Save Draft</Button>
              <Button onClick={() => setIsNewOpen(false)}>Post Entry</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search entries..." 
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
              <TableHead className="w-[140px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">Entry ID</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reference</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Total Amount</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center">Status</TableHead>
              <TableHead className="py-4 pr-6"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEntries.map((entry) => {
              const totalDebit = entry.lines.reduce((sum, line) => sum + line.debit, 0)
              return (
                <TableRow 
                  key={entry.id} 
                  className="hover:bg-secondary/10 transition-colors border-b border-border/20 cursor-pointer group"
                  onClick={() => handleEntryClick(entry)}
                >
                  <TableCell className="py-4 pl-6 font-mono text-sm">{entry.id}</TableCell>
                  <TableCell className="py-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      {entry.date}
                    </div>
                  </TableCell>
                  <TableCell className="py-4 font-medium text-sm">{entry.reference}</TableCell>
                  <TableCell className="py-4 text-right font-medium">
                    UGX {totalDebit.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <Badge variant="outline" className={`gap-1.5 font-normal ${entry.status === 'Posted' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-amber-200 bg-amber-50 text-amber-700'}`}>
                      {getStatusIcon(entry.status)}
                      {entry.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-right pr-6">
                    <div className="flex items-center justify-end">
                      <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent className="sm:max-w-xl">
          {selectedEntry && (
            <div className="space-y-8">
              <SheetHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="rounded-full">{selectedEntry.status}</Badge>
                  <span className="text-xs text-muted-foreground">Created by {selectedEntry.createdBy}</span>
                </div>
                <SheetTitle className="text-2xl font-bold tracking-tight">{selectedEntry.id}</SheetTitle>
                <SheetDescription>{selectedEntry.description}</SheetDescription>
              </SheetHeader>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Post Date</p>
                  <p className="text-sm font-medium">{selectedEntry.date}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Reference</p>
                  <p className="text-sm font-medium">{selectedEntry.reference}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Ledger Lines</h4>
                <div className="rounded-lg border border-border/40 overflow-hidden">
                  <Table>
                    <TableHeader className="bg-secondary/10">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="text-[10px] uppercase font-bold">Account</TableHead>
                        <TableHead className="text-right text-[10px] uppercase font-bold">Debit</TableHead>
                        <TableHead className="text-right text-[10px] uppercase font-bold">Credit</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedEntry.lines.map((line, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="py-3">
                            <div className="flex flex-col">
                              <span className="text-xs font-medium">{line.accountName}</span>
                              <span className="text-[10px] text-muted-foreground">{line.description}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right text-xs font-mono">
                            {line.debit > 0 ? line.debit.toLocaleString() : "-"}
                          </TableCell>
                          <TableCell className="text-right text-xs font-mono">
                            {line.credit > 0 ? line.credit.toLocaleString() : "-"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6">
                <Button variant="outline" className="rounded-full">Download PDF</Button>
                {selectedEntry.status === 'Draft' && (
                  <Button className="rounded-full px-8">Post Entry</Button>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
