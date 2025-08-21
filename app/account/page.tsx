import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Shield, CreditCard, Bell, Download, Key, Crown, Settings } from "lucide-react"

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-brand to-brand/80 bg-clip-text text-transparent">
            Account Settings
          </h1>
          <p className="text-muted-foreground">Manage your profile, preferences, and account security</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-brand" />
                  Profile Information
                </CardTitle>
                <CardDescription>Update your personal information and profile details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="h-20 w-20 ring-2 ring-brand/20">
                        <AvatarImage src="/placeholder.svg?height=80&width=80" />
                        <AvatarFallback className="text-lg bg-brand/10 text-brand">JD</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand rounded-full flex items-center justify-center">
                        <Settings className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-brand/30 text-brand hover:bg-brand/10 bg-transparent"
                      >
                        Change Photo
                      </Button>
                      <p className="text-xs text-muted-foreground mt-1">JPG, PNG or GIF. Max size 2MB.</p>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" defaultValue="John" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" defaultValue="Doe" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue="john.doe@example.com" />
                  </div>

                  <div>
                    <Label htmlFor="organization">Organization</Label>
                    <Input id="organization" defaultValue="Research University" />
                  </div>

                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Input id="bio" defaultValue="Data scientist and researcher" />
                  </div>

                  <Button className="bg-brand hover:bg-brand/90">Save Changes</Button>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced security card with accent color borders */}
            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-brand" />
                  Security Settings
                </CardTitle>
                <CardDescription>Manage your account security and authentication</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg hover:border-brand/30 transition-colors">
                    <div>
                      <h4 className="font-medium">Password</h4>
                      <p className="text-sm text-muted-foreground">Last changed 3 months ago</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-brand/30 text-brand hover:bg-brand/10 bg-transparent"
                    >
                      Change Password
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:border-brand/30 transition-colors">
                    <div>
                      <h4 className="font-medium">Two-Factor Authentication</h4>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-brand/30 text-brand hover:bg-brand/10 bg-transparent"
                    >
                      <Key className="h-4 w-4 mr-2" />
                      Enable 2FA
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:border-brand/30 transition-colors">
                    <div>
                      <h4 className="font-medium">Active Sessions</h4>
                      <p className="text-sm text-muted-foreground">Manage devices that are signed in to your account</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-brand/30 text-brand hover:bg-brand/10 bg-transparent"
                    >
                      View Sessions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced notification card with accent color borders */}
            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-brand" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Choose what notifications you want to receive</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Analysis Complete</h4>
                      <p className="text-sm text-muted-foreground">Get notified when your analyses finish</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">New Literature</h4>
                      <p className="text-sm text-muted-foreground">Weekly digest of new relevant papers</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">System Updates</h4>
                      <p className="text-sm text-muted-foreground">Important updates and maintenance notices</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Marketing Emails</h4>
                      <p className="text-sm text-muted-foreground">Product updates and feature announcements</p>
                    </div>
                    <input type="checkbox" className="rounded" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-brand" />
                  Subscription
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 border rounded-lg border-brand/30 bg-brand/5">
                    <Badge className="mb-2 bg-brand text-white">Pro Plan</Badge>
                    <div className="text-2xl font-bold text-brand">$29/month</div>
                    <p className="text-sm text-muted-foreground">Unlimited analyses and storage</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Next billing date</span>
                      <span className="text-brand font-medium">Jan 15, 2025</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Storage used</span>
                      <span className="text-brand font-medium">2.4 GB / 100 GB</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Analyses this month</span>
                      <span className="text-brand font-medium">47 / Unlimited</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full border-brand/30 text-brand hover:bg-brand/10 bg-transparent"
                  >
                    Manage Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced usage stats card with accent color borders */}
            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-brand" />
                  Usage Statistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Datasets uploaded</span>
                    <span className="font-medium text-brand">156</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Analyses completed</span>
                    <span className="font-medium text-brand">342</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Papers saved</span>
                    <span className="font-medium text-brand">89</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Knowledge items</span>
                    <span className="font-medium text-brand">124</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced data export card with accent color borders */}
            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-brand" />
                  Data Export
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Download all your data and analyses</p>
                  <Button
                    variant="outline"
                    className="w-full border-brand/30 text-brand hover:bg-brand/10 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
