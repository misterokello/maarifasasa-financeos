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

export function Vendors() {
  const vendors = [
    { id: "VEND-001", name: "Uganda Baati", category: "Hardware", contact: "James O.", phone: "+256 700 112233", status: "Active", balance: "UGX 5,000,000" },
    { id: "VEND-002", name: "Liquid Telecom", category: "Internet", contact: "Sarah M.", phone: "+256 772 998877", status: "Active", balance: "UGX 1,500,000" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Vendors</h1>
          <p className="text-muted-foreground">Manage your suppliers and contractors.</p>
        </div>
        <Button>Add Vendor</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vendor ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Balance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vendors.map((vendor) => (
              <TableRow key={vendor.id}>
                <TableCell className="font-medium">{vendor.id}</TableCell>
                <TableCell>{vendor.name}</TableCell>
                <TableCell>{vendor.category}</TableCell>
                <TableCell>{vendor.contact}</TableCell>
                <TableCell>
                  <Badge variant={vendor.status === "Active" ? "default" : "secondary"}>
                    {vendor.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{vendor.balance}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
