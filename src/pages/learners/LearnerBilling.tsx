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

export function LearnerBilling() {
  const bills = [
    { id: "LB-001", learner: "John Doe", cohort: "COH-001", plan: "Installment", due: "UGX 500,000", status: "Unpaid" },
    { id: "LB-002", learner: "Jane Smith", cohort: "COH-001", plan: "Upfront", due: "UGX 0", status: "Paid" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Learner Billing</h1>
          <p className="text-muted-foreground">Manage learner fee plans, installments, and receipts.</p>
        </div>
        <Button>Generate Invoice</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Learner Name</TableHead>
              <TableHead>Cohort</TableHead>
              <TableHead>Fee Plan</TableHead>
              <TableHead>Balance Due</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bills.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell className="font-medium">{bill.id}</TableCell>
                <TableCell>{bill.learner}</TableCell>
                <TableCell>{bill.cohort}</TableCell>
                <TableCell>{bill.plan}</TableCell>
                <TableCell>{bill.due}</TableCell>
                <TableCell>
                  <Badge variant={bill.status === "Paid" ? "secondary" : "destructive"}>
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
