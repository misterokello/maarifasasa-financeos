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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { Plus, Search, Filter, MoreHorizontal, FileDown } from "lucide-react"
import { initialAccounts } from "@/lib/accounting-data"
import type { Account, AccountType } from "@/lib/accounting-data"

export function ChartOfAccounts() {
  const [accounts, setAccounts] = React.useState<Account[]>(initialAccounts)
  const [search, setSearch] = React.useState("")
  const [isAddOpen, setIsAddOpen] = React.useState(false)
  const [newAccount, setNewAccount] = React.useState({ code: "", name: "", type: "Asset" as AccountType })

  const filteredAccounts = accounts.filter(acc => 
    acc.name.toLowerCase().includes(search.toLowerCase()) || 
    acc.code.includes(search)
  )

  const addAccount = () => {
    if (!newAccount.code || !newAccount.name) return
    const acc: Account = {
      ...newAccount,
      status: "Active",
      balance: 0,
      description: ""
    }
    setAccounts([...accounts, acc])
    setIsAddOpen(false)
    setNewAccount({ code: "", name: "", type: "Asset" })
  }

  const types: AccountType[] = ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense']

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Accounting</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Chart of Accounts</h1>
          <p className="text-sm text-muted-foreground">The foundation of your financial reporting. Manage your general ledger accounts.</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-full gap-2 border-border/40">
            <FileDown className="h-4 w-4" /> Export
          </Button>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 rounded-full px-6 gap-2 bg-primary text-primary-foreground hover:opacity-90 shadow">
              <Plus className="h-4 w-4" /> New Account
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add Account</DialogTitle>
                <DialogDescription>
                  Create a new general ledger account in your chart of accounts.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="code">Account Code</Label>
                  <Input 
                    id="code" 
                    placeholder="e.g. 1000" 
                    value={newAccount.code}
                    onChange={(e) => setNewAccount({...newAccount, code: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="name">Account Name</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g. Cash at Bank" 
                    value={newAccount.name}
                    onChange={(e) => setNewAccount({...newAccount, name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="type">Account Type</Label>
                  <Select value={newAccount.type} onValueChange={(val) => setNewAccount({...newAccount, type: val as AccountType})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {types.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={addAccount} className="w-full">Create Account</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search accounts..." 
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
        <div className="border-b border-border/40 mb-6">
          <TabsList className="bg-transparent h-auto p-0 gap-8">
            <TabsTrigger value="all" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-0 pb-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground transition-all">All Accounts</TabsTrigger>
            {types.map(type => (
              <TabsTrigger 
                key={type} 
                value={type.toLowerCase()} 
                className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-0 pb-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground transition-all"
              >
                {type}s
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="all" className="mt-0 focus-visible:outline-none">
          <div className="mercury-card bg-card overflow-hidden">
            <Table>
              <TableHeader className="bg-secondary/20">
                <TableRow className="hover:bg-transparent border-b border-border/40">
                  <TableHead className="w-[120px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">Code</TableHead>
                  <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Account Name</TableHead>
                  <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Type</TableHead>
                  <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Balance</TableHead>
                  <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center w-[100px]">Status</TableHead>
                  <TableHead className="py-4 pr-6"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAccounts.map((acc) => (
                  <TableRow key={acc.code} className="hover:bg-secondary/10 transition-colors border-b border-border/20 group">
                    <TableCell className="py-4 pl-6 font-mono text-sm">{acc.code}</TableCell>
                    <TableCell className="py-4 font-medium text-sm">{acc.name}</TableCell>
                    <TableCell className="py-4">
                      <Badge variant="outline" className="font-normal border-border/60">{acc.type}</Badge>
                    </TableCell>
                    <TableCell className="py-4 text-right font-medium">
                      UGX {acc.balance.toLocaleString()}
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <div className="flex justify-center">
                        <div className={`h-2 w-2 rounded-full ${acc.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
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
        </TabsContent>

        {types.map(type => (
          <TabsContent key={type} value={type.toLowerCase()} className="mt-0 focus-visible:outline-none">
            <div className="mercury-card bg-card overflow-hidden">
              <Table>
                <TableHeader className="bg-secondary/20">
                  <TableRow className="hover:bg-transparent border-b border-border/40">
                    <TableHead className="w-[120px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">Code</TableHead>
                    <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Account Name</TableHead>
                    <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Balance</TableHead>
                    <TableHead className="py-4 text-right pr-6"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAccounts.filter(a => a.type === type).map((acc) => (
                    <TableRow key={acc.code} className="hover:bg-secondary/10 transition-colors border-b border-border/20 group">
                      <TableCell className="py-4 pl-6 font-mono text-sm">{acc.code}</TableCell>
                      <TableCell className="py-4 font-medium text-sm">{acc.name}</TableCell>
                      <TableCell className="py-4 text-right font-medium">
                        UGX {acc.balance.toLocaleString()}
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
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
