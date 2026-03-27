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

export function Bills() {
  const bills = [
    { id: "BILL-2026-001", vendor: "Liquid Telecom", date: "2026-03-01", due: "2026-03-15", amount: "UGX 1,500,000", status: "Overdue" },
    { id: "BILL-2026-002", vendor: "Uganda Baati", date: "2026-03-20", due: "2026-04-20", amount: "UGX 5,000,000", status: "Pending Approval" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Bills</h1>
          <p className="text-muted-foreground">Manage your accounts payable and supplier bills.</p>
        </div>
        <Button>Record Bill</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bill #</TableHead>
              <TableHead>Vendor</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bills.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell className="font-medium">{bill.id}</TableCell>
                <TableCell>{bill.vendor}</TableCell>
                <TableCell>{bill.date}</TableCell>
                <TableCell>{bill.due}</TableCell>
                <TableCell>{bill.amount}</TableCell>
                <TableCell>
                  <Badge variant={bill.status === "Overdue" ? "destructive" : "secondary"}>
                    {bill.status}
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
