import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, UserPlus, Mail, Shield, UserX, UserCheck, Trash2 } from "lucide-react"
import { initialUsers } from "@/lib/org-data"
import type { User } from "@/lib/org-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function UserManagement() {
  const [users, setUsers] = React.useState<User[]>(initialUsers)
  const [isInviteOpen, setIsInviteOpen] = React.useState(false)
  const [newUser, setNewUser] = React.useState({ name: "", email: "", role: "Viewer" })

  const handleInvite = () => {
    if (!newUser.name || !newUser.email) return

    const user: User = {
      id: `u-${Date.now()}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role as any,
      status: "Active",
      lastLogin: "Never"
    }
    setUsers([user, ...users])
    setIsInviteOpen(false)
    setNewUser({ name: "", email: "", role: "Viewer" })
  }

  const toggleStatus = (id: string) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        return { ...u, status: u.status === "Active" ? "Inactive" : "Active" }
      }
      return u
    }))
  }

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id))
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Access Control</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Users & Roles</h1>
          <p className="text-sm text-muted-foreground">Manage your team's system access, permission levels, and account status.</p>
        </div>

        <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
          <DialogTrigger className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 rounded-full px-6 gap-2 bg-primary text-primary-foreground hover:opacity-90 shadow">
            <UserPlus className="h-4 w-4" /> Invite Team Member
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Invite Member</DialogTitle>
              <DialogDescription>
                Send an invitation to join the Maarifasasa FinanceOS workspace.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="e.g. Alex Malinga" 
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="alex@maarifasasa.com" 
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">System Role</Label>
                <Select value={newUser.role} onValueChange={(val) => setNewUser({...newUser, role: val as any})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Super Admin">Super Admin</SelectItem>
                    <SelectItem value="Finance Manager">Finance Manager</SelectItem>
                    <SelectItem value="Accountant">Accountant</SelectItem>
                    <SelectItem value="Viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleInvite} className="w-full">Send Invitation</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mercury-card bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-secondary/20">
            <TableRow className="hover:bg-transparent border-b border-border/40">
              <TableHead className="w-[300px] py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground pl-6">Member</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
              <TableHead className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Last Login</TableHead>
              <TableHead className="py-4 text-right pr-6"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} className="hover:bg-secondary/10 transition-colors border-b border-border/20">
                <TableCell className="py-4 pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border">
                      <AvatarFallback className="bg-secondary text-foreground text-xs font-medium">
                        {user.name.split(' ').map(n => n[0] || '').join('') || '?'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{user.name}</span>
                      <span className="text-xs text-muted-foreground">{user.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-2">
                    <Shield className="h-3 w-3 text-muted-foreground" />
                    <span className="text-sm font-medium">{user.role}</span>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <Badge 
                    variant={user.status === 'Active' ? "default" : "secondary"} 
                    className={`rounded-full font-normal ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-100'}`}
                  >
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-4">
                  <span className="text-sm text-muted-foreground">{user.lastLogin}</span>
                </TableCell>
                <TableCell className="py-4 text-right pr-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-secondary transition-colors focus:outline-none">
                      <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="gap-2">
                        <Mail className="h-4 w-4" /> Resend Invite
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toggleStatus(user.id)} className="gap-2">
                        {user.status === 'Active' ? <UserX className="h-4 w-4 text-rose-500" /> : <UserCheck className="h-4 w-4 text-emerald-500" />}
                        {user.status === 'Active' ? "Deactivate" : "Activate"}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => deleteUser(user.id)} className="text-destructive gap-2">
                        <Trash2 className="h-4 w-4" /> Remove Access
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardHeader>
            <CardTitle className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Role Permissions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Configure what each role can see and do across the system. 
              Permissions are additive and based on the department.
            </p>
            <Button variant="outline" className="w-full rounded-full border-border/40">Manage Role matrix</Button>
          </CardContent>
        </Card>
        <Card className="mercury-card border-none shadow-none bg-secondary/10">
          <CardHeader>
            <CardTitle className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Audit Log</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Track all security-related changes, login attempts, and permission modifications.
            </p>
            <Button variant="outline" className="w-full rounded-full border-border/40">View access logs</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
