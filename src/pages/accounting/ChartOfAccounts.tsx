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

export function ChartOfAccounts() {
  const accounts = [
    { code: "1000", name: "Cash on Hand", type: "Asset", status: "Active" },
    { code: "1010", name: "Stanbic Bank Operating", type: "Asset", status: "Active" },
    { code: "2000", name: "Accounts Payable", type: "Liability", status: "Active" },
    { code: "3000", name: "Retained Earnings", type: "Equity", status: "Active" },
    { code: "4000", name: "Academy Revenue", type: "Revenue", status: "Active" },
    { code: "5000", name: "Payroll Expense", type: "Expense", status: "Active" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Chart of Accounts</h1>
          <p className="text-muted-foreground">Manage your general ledger accounts.</p>
        </div>
        <Button>Add Account</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Account Code</TableHead>
              <TableHead>Account Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {accounts.map((acc) => (
              <TableRow key={acc.code}>
                <TableCell className="font-medium">{acc.code}</TableCell>
                <TableCell>{acc.name}</TableCell>
                <TableCell>{acc.type}</TableCell>
                <TableCell>
                  <Badge variant={acc.status === "Active" ? "default" : "secondary"}>
                    {acc.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
