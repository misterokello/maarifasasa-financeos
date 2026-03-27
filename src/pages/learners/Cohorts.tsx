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

export function Cohorts() {
  const cohorts = [
    { id: "COH-001", program: "Software Engineering Bootcamp", start: "Jan 2026", end: "Jun 2026", learners: 35, status: "Active" },
    { id: "COH-002", program: "Data Science Accelerator", start: "Mar 2026", end: "Aug 2026", learners: 15, status: "Enrolling" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Cohorts</h1>
          <p className="text-muted-foreground">Manage active programs and cohorts.</p>
        </div>
        <Button>Create Cohort</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cohort ID</TableHead>
              <TableHead>Program</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Learners</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cohorts.map((cohort) => (
              <TableRow key={cohort.id}>
                <TableCell className="font-medium">{cohort.id}</TableCell>
                <TableCell>{cohort.program}</TableCell>
                <TableCell>{cohort.start}</TableCell>
                <TableCell>{cohort.end}</TableCell>
                <TableCell>{cohort.learners}</TableCell>
                <TableCell>
                  <Badge variant={cohort.status === "Active" ? "default" : "secondary"}>
                    {cohort.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Manage</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
