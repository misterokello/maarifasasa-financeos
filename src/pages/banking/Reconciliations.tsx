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

export function Reconciliations() {
  const transactions = [
    { id: "TXN-991", date: "2026-03-25", description: "Deposit from MTN", amount: "+UGX 5,000,000", match: "INV-2026-002", status: "Matched" },
    { id: "TXN-992", date: "2026-03-26", description: "Supplier Payment (Uganda Baati)", amount: "-UGX 2,500,000", match: "Pending", status: "Unmatched" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Reconciliations</h1>
          <p className="text-muted-foreground">Match bank transactions to system invoices and bills.</p>
        </div>
        <Button variant="outline">Import Statement</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Suggested Match</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((txn) => (
              <TableRow key={txn.id}>
                <TableCell>{txn.date}</TableCell>
                <TableCell>{txn.description}</TableCell>
                <TableCell className={txn.amount.startsWith('+') ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>{txn.amount}</TableCell>
                <TableCell>{txn.match}</TableCell>
                <TableCell>
                  <Badge variant={txn.status === "Matched" ? "default" : "destructive"}>
                    {txn.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">{txn.status === "Matched" ? "Review" : "Find Match"}</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
