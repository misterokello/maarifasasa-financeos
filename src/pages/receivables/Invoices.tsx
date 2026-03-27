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

export function Invoices() {
  const invoices = [
    { id: "INV-2026-001", customer: "MTN Uganda", date: "2026-03-01", due: "2026-03-31", amount: "UGX 10,000,000", status: "Sent" },
    { id: "INV-2026-002", customer: "SafeBoda", date: "2026-03-15", due: "2026-04-14", amount: "UGX 5,000,000", status: "Paid" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Invoices</h1>
          <p className="text-muted-foreground">Manage your accounts receivable invoices.</p>
        </div>
        <Button>Create Invoice</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice #</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-medium">{inv.id}</TableCell>
                <TableCell>{inv.customer}</TableCell>
                <TableCell>{inv.date}</TableCell>
                <TableCell>{inv.due}</TableCell>
                <TableCell>{inv.amount}</TableCell>
                <TableCell>
                  <Badge variant={inv.status === "Paid" ? "secondary" : "default"}>
                    {inv.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
