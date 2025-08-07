"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Settings, Plus } from "lucide-react"

export function AdvertiserSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">General</h1>
        <p className="text-muted-foreground">Manage your advertiser settings and configuration</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Advertiser Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="advertiserName">Advertiser name</Label>
            <Input id="advertiserName" defaultValue="Adobe" />
          </div>

          <div>
            <Label htmlFor="category">Category</Label>
            <Select defaultValue="software">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="software">Software</SelectItem>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="healthcare">Healthcare</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="advertiserUrl">Advertiser URL</Label>
            <Input id="advertiserUrl" defaultValue="http://www.adobe.com" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle>Adobe IMS IDs</CardTitle>
            <Badge variant="secondary">Admin</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Adobe IMS IDs allow you to share data across Adobe products. You can get these IDs from your account
            manager.
          </p>

          <div>
            <Label htmlFor="accountImsId">Account IMS org and ID</Label>
            <Input id="accountImsId" placeholder="No Account IMS Org ID" disabled />
          </div>

          <div>
            <Label htmlFor="advertiserImsId">Advertiser IMS org and ID</Label>
            <Input id="advertiserImsId" defaultValue="Adobe Corp (9E1005A551ED61CA0A490D45@AdobeOrg)" disabled />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle>Integrations</CardTitle>
            <Badge variant="secondary">Admin</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
              <div>INTEGRATION</div>
              <div>PRODUCT</div>
              <div>STATUS</div>
              <div>DATE MODIFIED</div>
            </div>

            <div className="grid grid-cols-4 gap-4 items-center py-2">
              <div className="font-medium">Attribution services</div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
                  A
                </div>
                Adobe Media Optimizer
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Active
              </div>
              <div className="text-muted-foreground">Nov 27, 2024</div>
              <div className="flex justify-end">
                <Button variant="ghost" size="sm">
                  <Settings className="w-4 h-4" />
                  Settings
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 items-center py-2">
              <div className="font-medium">Google Analytics</div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs font-bold">
                  G
                </div>
                Google Analytics
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                Inactive
              </div>
              <div className="text-muted-foreground">Oct 15, 2024</div>
              <div className="flex justify-end">
                <Button variant="ghost" size="sm">
                  <Plus className="w-4 h-4" />
                  Add Integration
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
