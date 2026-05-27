import * as React from "react"
import { useAuth } from "@/context/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Shield, Bell, Loader2 } from "lucide-react"

export function Profile() {
  const { user, updateProfile } = useAuth()
  const [isSaving, setIsSaving] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || ""
  })

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      updateProfile(formData)
      setIsSaving(false)
    }, 1000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col gap-2 pt-6">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Account Settings</h2>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">User Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your personal information, security preferences, and notifications.</p>
      </div>

      <div className="grid gap-8">
        {/* Personal Information */}
        <Card className="mercury-card border-none shadow-none bg-card">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Personal Information</CardTitle>
            <CardDescription>Update your public identity and contact details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="relative group">
                <Avatar className="h-24 w-24 border-2 border-background ring-2 ring-primary/10">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="bg-primary/5 text-primary text-2xl font-bold">
                    {(user?.name ?? 'U').split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <button className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="h-6 w-6 text-white" />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold">{user?.name}</h3>
                <p className="text-sm text-muted-foreground">{user?.role}</p>
                <div className="flex gap-2 mt-2">
                  <Button variant="outline" size="sm" className="rounded-full">Change Photo</Button>
                  <Button variant="ghost" size="sm" className="rounded-full text-rose-500 hover:text-rose-600 hover:bg-rose-50">Remove</Button>
                </div>
              </div>
            </div>

            <Separator className="bg-border/40" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Full Name</Label>
                <Input 
                  id="name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Email Address</Label>
                <Input 
                  id="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Job Title / Role</Label>
                <Input 
                  id="role" 
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button 
                onClick={handleSave} 
                disabled={isSaving}
                className="rounded-full px-10 bg-primary text-primary-foreground hover:opacity-90"
              >
                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Changes"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="mercury-card border-none shadow-none bg-secondary/10">
            <CardHeader>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Security</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">Two-Factor Auth</p>
                  <p className="text-xs text-muted-foreground">Secure your account with 2FA.</p>
                </div>
                <Switch />
              </div>
              <Separator className="bg-border/40" />
              <Button variant="outline" className="w-full rounded-full">Update Password</Button>
            </CardContent>
          </Card>

          <Card className="mercury-card border-none shadow-none bg-secondary/10">
            <CardHeader>
              <div className="flex items-center gap-2 mb-1">
                <Bell className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Notifications</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">Email Alerts</p>
                  <p className="text-xs text-muted-foreground">Get notified of daily summaries.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-border/40" />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">System Reports</p>
                  <p className="text-xs text-muted-foreground">Receive weekly financial reports.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
