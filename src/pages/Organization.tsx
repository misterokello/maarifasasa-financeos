import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2, CheckCircle2, MapPin, Briefcase } from "lucide-react"
import { initialCompany, initialBranches, initialBusinessUnits } from "@/lib/org-data"
import type { Branch, BusinessUnit } from "@/lib/org-data"

export function Organization() {
  const [company, setCompany] = React.useState(initialCompany)
  const [branches, setBranches] = React.useState(initialBranches)
  const [units, setUnits] = React.useState(initialBusinessUnits)
  const [isSaving, setIsSaving] = React.useState(false)

  const handleSaveProfile = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
    }, 1000)
  }

  const addBranch = () => {
    const newBranch: Branch = {
      id: `br-${Date.now()}`,
      name: "New Branch",
      location: "Enter Location",
      status: 'active'
    }
    setBranches([...branches, newBranch])
  }

  const deleteBranch = (id: string) => {
    setBranches(branches.filter(b => b.id !== id))
  }

  const addUnit = () => {
    const newUnit: BusinessUnit = {
      id: `bu-${Date.now()}`,
      name: "New Business Unit",
      status: 'active',
      description: "Enter description"
    }
    setUnits([...units, newUnit])
  }

  const deleteUnit = (id: string) => {
    setUnits(units.filter(u => u.id !== id))
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col gap-2 pt-6">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Workspace</h2>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Organization</h1>
        <p className="text-sm text-muted-foreground">Configure your company identity, physical presence, and operational units.</p>
      </div>

      <Tabs defaultValue="company" className="w-full">
        <div className="border-b border-border/40 mb-6">
          <TabsList className="bg-transparent h-auto p-0 gap-8">
            <TabsTrigger 
              value="company" 
              className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-0 pb-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground transition-all"
            >
              Company Profile
            </TabsTrigger>
            <TabsTrigger 
              value="branches" 
              className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-0 pb-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground transition-all"
            >
              Branches
            </TabsTrigger>
            <TabsTrigger 
              value="units" 
              className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-0 pb-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground transition-all"
            >
              Business Units
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="company" className="mt-0 focus-visible:outline-none">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <Card className="mercury-card border-none shadow-none bg-card">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold">General Information</CardTitle>
                  <CardDescription>Primary identity details for Maarifasasa Limited.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Legal Name</Label>
                      <Input 
                        id="name" 
                        value={company.name} 
                        onChange={(e) => setCompany({...company, name: e.target.value})}
                        className="bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="registration" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Registration No.</Label>
                      <Input 
                        id="registration" 
                        value={company.registrationNumber} 
                        onChange={(e) => setCompany({...company, registrationNumber: e.target.value})}
                        className="bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="taxId" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Tax ID (TIN)</Label>
                      <Input 
                        id="taxId" 
                        value={company.taxId} 
                        onChange={(e) => setCompany({...company, taxId: e.target.value})}
                        className="bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Website</Label>
                      <Input 
                        id="website" 
                        value={company.website} 
                        onChange={(e) => setCompany({...company, website: e.target.value})}
                        className="bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Registered Address</Label>
                    <Input 
                      id="address" 
                      value={company.address} 
                      onChange={(e) => setCompany({...company, address: e.target.value})}
                      className="bg-secondary/20 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                    />
                  </div>
                  <div className="flex justify-end pt-4">
                    <Button 
                      onClick={handleSaveProfile} 
                      disabled={isSaving}
                      className="rounded-full px-8 bg-primary text-primary-foreground hover:opacity-90"
                    >
                      {isSaving ? "Saving..." : "Save Profile"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card className="mercury-card border-none shadow-none bg-secondary/10">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Localization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Base Currency</span>
                    <Badge variant="outline" className="font-mono">{company.baseCurrency}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Timezone</span>
                    <span className="text-sm font-medium">GMT+3 (EAT)</span>
                  </div>
                  <Separator className="bg-border/40" />
                  <p className="text-xs text-muted-foreground italic">
                    Currency settings are locked after initial setup to maintain ledger integrity.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="branches" className="mt-0 focus-visible:outline-none">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium tracking-tight">Active Branches</h3>
            <Button onClick={addBranch} variant="outline" className="rounded-full gap-2 border-border/60 hover:bg-secondary">
              <Plus className="h-4 w-4" /> Add Branch
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {branches.map((branch) => (
              <Card key={branch.id} className="mercury-card border-none shadow-none bg-card hover:bg-secondary/10 transition-all group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary/60" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={branch.status === 'active' ? "default" : "secondary"} className={branch.status === 'active' ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : ""}>
                        {branch.status}
                      </Badge>
                      <Button onClick={() => deleteBranch(branch.id)} variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <h4 className="font-semibold text-lg mb-1">{branch.name}</h4>
                  <p className="text-sm text-muted-foreground">{branch.location}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="units" className="mt-0 focus-visible:outline-none">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium tracking-tight">Operational Units</h3>
            <Button onClick={addUnit} variant="outline" className="rounded-full gap-2 border-border/60 hover:bg-secondary">
              <Plus className="h-4 w-4" /> New Unit
            </Button>
          </div>
          <Card className="mercury-card border-none shadow-none bg-card overflow-hidden">
            <div className="divide-y divide-border/40">
              {units.map((unit) => (
                <div key={unit.id} className="flex items-center justify-between p-6 hover:bg-secondary/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{unit.name}</h4>
                      <p className="text-xs text-muted-foreground">{unit.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <Badge variant="outline" className="gap-1.5 font-normal">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" /> {unit.status}
                    </Badge>
                    <Button onClick={() => deleteUnit(unit.id)} variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
