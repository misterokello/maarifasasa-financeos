import * as React from "react"
import { Link } from "react-router-dom"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight, ArrowRight } from "lucide-react"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from "recharts"
import { recentTransactions, cashflowData } from "@/lib/dashboard-data"
import type { Transaction } from "@/lib/dashboard-data"
import { TransactionDetail } from "@/components/dashboard/transaction-detail"

export function Dashboard() {
  const [selectedTransaction, setSelectedTransaction] = React.useState<Transaction | null>(null)
  const [detailOpen, setDetailOpen] = React.useState(false)

  const handleTransactionClick = (tx: Transaction) => {
    setSelectedTransaction(tx)
    setDetailOpen(true)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col gap-2 pt-6">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Total Cash Balance</h2>
        <div className="text-5xl md:text-7xl font-semibold tracking-tighter text-foreground">
          UGX 89.0M
        </div>
        <p className="text-sm text-muted-foreground mt-2">Across all operating and reserve accounts</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-3">
        <Link to="/receivables/invoices" className="block transition-transform hover:-translate-y-1">
          <Card className="mercury-card border-none shadow-none bg-secondary/40 h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue (YTD)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-tight">UGX 450.5M</div>
              <div className="flex items-center text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +20.1% from last year
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link to="/payables/bills" className="block transition-transform hover:-translate-y-1">
          <Card className="mercury-card border-none shadow-none bg-secondary/40 h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Spending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-tight">UGX 125.2M</div>
              <div className="flex items-center text-xs text-rose-600 dark:text-rose-400 mt-1 font-medium">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +10% from last month
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link to="/projects/directory" className="block transition-transform hover:-translate-y-1">
          <Card className="mercury-card border-none shadow-none bg-secondary/40 h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-tight">12</div>
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                Running programs
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium tracking-tight">Recent Transactions</h3>
            <Link to="/accounting/journal-entries">
              <button className="text-sm font-medium text-muted-foreground hover:text-foreground flex items-center transition-colors">
                View all <ArrowRight className="ml-1 h-3 w-3" />
              </button>
            </Link>
          </div>
          
          <div className="mercury-card bg-card overflow-hidden">
            <div className="divide-y divide-border/40">
              {recentTransactions.map((tx) => (
                <div 
                  key={tx.id} 
                  className="flex items-center justify-between p-4 hover:bg-secondary/20 transition-colors cursor-pointer group"
                  onClick={() => handleTransactionClick(tx)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center transition-colors ${tx.type === 'deposit' ? 'bg-emerald-100/50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 group-hover:bg-emerald-200/50' : 'bg-secondary text-foreground group-hover:bg-secondary-foreground/10'}`}>
                      {tx.type === 'deposit' ? <ArrowDownRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-foreground">{tx.name}</p>
                      <p className="text-xs text-muted-foreground">{tx.desc}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium text-sm text-foreground`}>
                      {tx.type === 'deposit' ? '+' : '-'}{tx.currency} {(tx.amount / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-xs text-muted-foreground">{tx.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium tracking-tight">Cashflow</h3>
          <div className="mercury-card p-6 h-[400px] bg-card">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashflowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.92 0 0)" opacity={0.5} />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'oklch(0.55 0 0)' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'oklch(0.55 0 0)' }}
                  tickFormatter={(val) => `${val / 1000000}M`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    borderColor: 'var(--border)', 
                    borderRadius: '8px',
                    fontSize: '12px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="inflow" 
                  stroke="var(--color-primary)" 
                  fillOpacity={1} 
                  fill="url(#colorInflow)" 
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="outflow" 
                  stroke="oklch(0.60 0.20 25)" 
                  fillOpacity={0} 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium px-2">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span>Inflow</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-destructive border-dashed border" />
              <span>Outflow</span>
            </div>
          </div>
        </div>
      </div>

      <TransactionDetail 
        transaction={selectedTransaction} 
        open={detailOpen} 
        onOpenChange={setDetailOpen} 
      />
    </div>
  )
}
