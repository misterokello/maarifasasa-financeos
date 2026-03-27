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

export function Payouts() {
  const payouts = [
    { id: "PAY-2026-03-01", contractor: "Simon P.", period: "March 1-15, 2026", hours: 40, amount: "UGX 2,000,000", status: "Pending Approval" },
    { id: "PAY-2026-02-02", contractor: "Grace W.", period: "Feb 1-28, 2026", hours: 30, amount: "UGX 1,800,000", status: "Paid" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Payouts & Timesheets</h1>
          <p className="text-muted-foreground">Review and approve contractor payouts and timesheets.</p>
        </div>
        <Button>New Timesheet</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Payout ID</TableHead>
              <TableHead>Contractor</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Hours/Units</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payouts.map((payout) => (
              <TableRow key={payout.id}>
                <TableCell className="font-medium">{payout.id}</TableCell>
                <TableCell>{payout.contractor}</TableCell>
                <TableCell>{payout.period}</TableCell>
                <TableCell>{payout.hours}</TableCell>
                <TableCell>{payout.amount}</TableCell>
                <TableCell>
                  <Badge variant={payout.status === "Paid" ? "secondary" : "default"}>
                    {payout.status}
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
