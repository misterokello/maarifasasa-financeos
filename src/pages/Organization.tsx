import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function Organization() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Organization Setup</h1>
        <p className="text-muted-foreground">Manage Company Profile, Branches, and Business Units.</p>
      </div>

      <Tabs defaultValue="company" className="w-full max-w-4xl">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="company">Company Profile</TabsTrigger>
          <TabsTrigger value="branches">Branches</TabsTrigger>
          <TabsTrigger value="departments">Business Units</TabsTrigger>
        </TabsList>
        <TabsContent value="company">
          <Card>
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>Update Maarifasasa Limited details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="name">Company Name</Label>
                <Input id="name" defaultValue="Maarifasasa Limited" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="registration">Registration Number</Label>
                <Input id="registration" defaultValue="8002000000123" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="baseCurrency">Base Currency</Label>
                <Input id="baseCurrency" defaultValue="UGX" disabled />
              </div>
              <Button className="mt-4">Save Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="branches">
          <Card>
            <CardHeader>
              <CardTitle>Branches & Locations</CardTitle>
              <CardDescription>Manage regional or local branches.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="mb-6 space-y-2 text-sm">
                <li className="flex justify-between border-b pb-2"><span>Kampala (HQ)</span><span className="text-muted-foreground">Uganda</span></li>
                <li className="flex justify-between border-b pb-2"><span>Nairobi</span><span className="text-muted-foreground">Kenya</span></li>
              </ul>
              <Button variant="outline">Add New Branch</Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="departments">
          <Card>
            <CardHeader>
              <CardTitle>Business Units</CardTitle>
              <CardDescription>Configure business arms for revenue tracking.</CardDescription>
            </CardHeader>
            <CardContent>
            <ul className="mb-6 space-y-2 text-sm">
                <li className="flex justify-between border-b pb-2"><span>Academy</span><span className="text-muted-foreground">Active</span></li>
                <li className="flex justify-between border-b pb-2"><span>Talent Accelerator</span><span className="text-muted-foreground">Active</span></li>
                <li className="flex justify-between border-b pb-2"><span>Managed Services</span><span className="text-muted-foreground">Active</span></li>
              </ul>
              <Button variant="outline">Add Business Unit</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
