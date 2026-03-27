import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export function Budgets() {
  const budgets = [
    { id: "BUD-2026-H1", department: "Academy", limit: "UGX 500,000,000", used: "UGX 200,000,000", remaining: "UGX 300,000,000", percent: "40%" },
    { id: "BUD-2026-H1", department: "Marketing", limit: "UGX 150,000,000", used: "UGX 100,000,000", remaining: "UGX 50,000,000", percent: "66%" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Budgets & Planning</h1>
          <p className="text-muted-foreground">Track operating budgets, variance, and fixed assets.</p>
        </div>
        <Button>Initialize Budget</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Budget ID</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Total Limit</TableHead>
              <TableHead>Amount Used</TableHead>
              <TableHead>Remaining</TableHead>
              <TableHead className="text-right">Utilization</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {budgets.map((bud, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{bud.id}</TableCell>
                <TableCell>{bud.department}</TableCell>
                <TableCell>{bud.limit}</TableCell>
                <TableCell>{bud.used}</TableCell>
                <TableCell className="text-green-600">{bud.remaining}</TableCell>
                <TableCell className="text-right font-medium">{bud.percent}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
