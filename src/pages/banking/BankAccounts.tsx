import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export function BankAccounts() {
  const accounts = [
    { id: "ACC-001", name: "Stanbic Operating", type: "Bank", currency: "UGX", balance: "UGX 45,000,000" },
    { id: "ACC-002", name: "MTN MoMo Corporate", type: "Mobile Money", currency: "UGX", balance: "UGX 12,000,000" },
    { id: "ACC-003", name: "HQ Petty Cash", type: "Petty Cash", currency: "UGX", balance: "UGX 500,000" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Banking & Cash</h1>
          <p className="text-muted-foreground">Manage organization bank accounts and mobile money wallets.</p>
        </div>
        <Button>Add Account</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Account ID</TableHead>
              <TableHead>Account Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Currency</TableHead>
              <TableHead className="text-right">Current Balance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {accounts.map((acc) => (
              <TableRow key={acc.id}>
                <TableCell className="font-medium">{acc.id}</TableCell>
                <TableCell>{acc.name}</TableCell>
                <TableCell>{acc.type}</TableCell>
                <TableCell>{acc.currency}</TableCell>
                <TableCell className="text-right font-semibold">{acc.balance}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
