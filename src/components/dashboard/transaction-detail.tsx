import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Transaction } from "@/lib/dashboard-data"
import { Calendar, Receipt, Tag, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react"

interface TransactionDetailProps {
  transaction: Transaction | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TransactionDetail({ transaction, open, onOpenChange }: TransactionDetailProps) {
  if (!transaction) return null

  const isDeposit = transaction.type === 'deposit'

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md">
        <SheetHeader className="text-left pb-6">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={isDeposit ? "default" : "secondary"} className={isDeposit ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : ""}>
              {transaction.category}
            </Badge>
            <Badge variant="outline" className="capitalize">
              {transaction.status}
            </Badge>
          </div>
          <SheetTitle className="text-2xl font-bold tracking-tight">
            {transaction.name}
          </SheetTitle>
          <SheetDescription className="text-base">
            {transaction.desc}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6">
          <div className="bg-secondary/30 rounded-xl p-6 text-center">
            <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Transaction Amount</p>
            <p className={`text-3xl font-bold ${isDeposit ? 'text-foreground' : 'text-foreground'}`}>
              {isDeposit ? '+' : '-'}{transaction.currency} {transaction.amount.toLocaleString()}
            </p>
          </div>

          <div className="grid gap-4">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-secondary/50 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Date</p>
                <p className="text-sm text-muted-foreground">{transaction.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-secondary/50 flex items-center justify-center">
                <Receipt className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Reference ID</p>
                <p className="text-sm text-muted-foreground uppercase">{transaction.id}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-secondary/50 flex items-center justify-center">
                <Tag className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Type</p>
                <p className="text-sm text-muted-foreground capitalize flex items-center gap-1">
                  {isDeposit ? <ArrowDownRight className="h-3 w-3" /> : <ArrowUpRight className="h-3 w-3" />}
                  {transaction.type}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-secondary/50 flex items-center justify-center">
                <Clock className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Recorded at</p>
                <p className="text-sm text-muted-foreground">12:45 PM EAT</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Audit Log</p>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 mt-1.5" />
                <div>
                  <p className="text-sm font-medium">Verified by Finance Admin</p>
                  <p className="text-xs text-muted-foreground">Today at 1:15 PM</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-500 mt-1.5" />
                <div>
                  <p className="text-sm font-medium">Matched with Bank Statement</p>
                  <p className="text-xs text-muted-foreground">Today at 10:30 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
