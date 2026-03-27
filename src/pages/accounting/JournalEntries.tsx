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

export function JournalEntries() {
  const entries = [
    { id: "JE-001", date: "2026-03-27", reference: "Opening Balances", status: "Posted", amount: "UGX 50,000,000" },
    { id: "JE-002", date: "2026-03-28", reference: "Depreciation Q1", status: "Draft", amount: "UGX 2,500,000" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Journal Entries</h1>
          <p className="text-muted-foreground">View and manage manual journal entries.</p>
        </div>
        <Button>New Journal Entry</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Entry #</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Reference</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell className="font-medium">{entry.id}</TableCell>
                <TableCell>{entry.date}</TableCell>
                <TableCell>{entry.reference}</TableCell>
                <TableCell>{entry.amount}</TableCell>
                <TableCell>
                  <Badge variant={entry.status === "Posted" ? "default" : "outline"}>
                    {entry.status}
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
