import { useEffect, useState } from "react"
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
import { supabase } from "@/lib/supabase"
import type { Database } from "@/lib/database.types"

type Project = Database['public']['Tables']['projects']['Row']

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProjects() {
      // In a real application, RLS would filter by organization automatically
      // For fallback/demo, we mix real data with placeholder if empty
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (!error && data && data.length > 0) {
        setProjects(data)
      } else {
        // Fallback to mock data if there is no supabase connection or empty tables
        setProjects([
          { id: "PROJ-2026-01", organization_id: "org-1", client_name: "Save the Children", project_name: "Youth Skills Training", total_budget: 100000000, amount_spent: 45000000, status: "In Progress", created_at: new Date().toISOString() },
          { id: "PROJ-2026-02", organization_id: "org-1", client_name: "Ministry of ICT", project_name: "Digital Talent Pool", total_budget: 250000000, amount_spent: 250000000, status: "Completed", created_at: new Date().toISOString() },
        ])
      }
      setLoading(false)
    }

    fetchProjects()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Project Finance</h1>
          <p className="text-muted-foreground">Manage client projects, milestones, and profitability.</p>
        </div>
        <Button>New Project</Button>
      </div>
      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project ID</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Project Name</TableHead>
              <TableHead>Total Budget</TableHead>
              <TableHead>Amount Spent</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">Loading projects...</TableCell></TableRow>
            ) : projects.map((proj) => (
              <TableRow key={proj.id}>
                <TableCell className="font-medium">{proj.id.substring(0, 13)}</TableCell>
                <TableCell>{proj.client_name}</TableCell>
                <TableCell>{proj.project_name}</TableCell>
                <TableCell>UGX {proj.total_budget.toLocaleString()}</TableCell>
                <TableCell>UGX {proj.amount_spent.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={proj.status === "Completed" ? "default" : "secondary"}>
                    {proj.status}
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
