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

export function PurchaseOrders() {
  const pos = [
    { id: "PO-2026-001", vendor: "Apple Reseller Kampala", item: "MacBook Pro M3 x5", amount: "UGX 45,000,000", status: "Approved" },
    { id: "PO-2026-002", vendor: "Office Supplies Ltd", item: "Stationery Q1", amount: "UGX 1,200,000", status: "Pending Approval" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Purchase Orders</h1>
          <p className="text-muted-foreground">Manage procurement workflows and purchase approvals.</p>
        </div>
        <Button>Create PO</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>PO ID</TableHead>
              <TableHead>Vendor</TableHead>
              <TableHead>Item Summary</TableHead>
              <TableHead>Estimated Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pos.map((po) => (
              <TableRow key={po.id}>
                <TableCell className="font-medium">{po.id}</TableCell>
                <TableCell>{po.vendor}</TableCell>
                <TableCell>{po.item}</TableCell>
                <TableCell>{po.amount}</TableCell>
                <TableCell>
                  <Badge variant={po.status === "Approved" ? "default" : "secondary"}>
                    {po.status}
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
