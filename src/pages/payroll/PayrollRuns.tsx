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

export function PayrollRuns() {
  const runs = [
    { id: "PR-2026-03", period: "March 2026", employees: 24, gross: "UGX 45,000,000", net: "UGX 32,500,000", status: "Processing" },
    { id: "PR-2026-02", period: "February 2026", employees: 24, gross: "UGX 45,000,000", net: "UGX 32,500,000", status: "Paid" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Payroll Runs</h1>
          <p className="text-muted-foreground">Process monthly payroll and statutory calculations.</p>
        </div>
        <Button>New Payroll Run</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Run ID</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Employees</TableHead>
              <TableHead>Total Gross</TableHead>
              <TableHead>Total Net Pay</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {runs.map((run) => (
              <TableRow key={run.id}>
                <TableCell className="font-medium">{run.id}</TableCell>
                <TableCell>{run.period}</TableCell>
                <TableCell>{run.employees}</TableCell>
                <TableCell>{run.gross}</TableCell>
                <TableCell>{run.net}</TableCell>
                <TableCell>
                  <Badge variant={run.status === "Paid" ? "secondary" : "default"}>
                    {run.status}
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
