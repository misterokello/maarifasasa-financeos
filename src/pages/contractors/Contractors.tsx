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

export function Contractors() {
  const contractors = [
    { id: "CONT-001", name: "Simon P.", role: "Technical Facilitator", rate: "UGX 50,000/hr", status: "Active" },
    { id: "CONT-002", name: "Grace W.", role: "Design Consultant", rate: "UGX 60,000/hr", status: "Active" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Contractors</h1>
          <p className="text-muted-foreground">Manage contractor/facilitator profiles and rate cards.</p>
        </div>
        <Button>Add Contractor</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Contractor ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Rate</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contractors.map((cont) => (
              <TableRow key={cont.id}>
                <TableCell className="font-medium">{cont.id}</TableCell>
                <TableCell>{cont.name}</TableCell>
                <TableCell>{cont.role}</TableCell>
                <TableCell>{cont.rate}</TableCell>
                <TableCell>
                  <Badge variant={cont.status === "Active" ? "default" : "secondary"}>
                    {cont.status}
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
