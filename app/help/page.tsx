import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, MessageCircle, Video, FileText, ExternalLink, ChevronRight } from "lucide-react"

export default function HelpPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Help & Support</h1>
          <p className="text-muted-foreground">Find answers, tutorials, and get support for MetaMiner</p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Help Articles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input placeholder="Search for help articles, tutorials, or FAQs..." className="text-base" />
              <Button>Search</Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-brand" />
                Getting Started
              </CardTitle>
              <CardDescription>Learn the basics of MetaMiner</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                  <span className="text-sm font-medium">Quick Start Guide</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                  <span className="text-sm font-medium">Uploading Your First Dataset</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                  <span className="text-sm font-medium">Understanding the Interface</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                  <span className="text-sm font-medium">Basic Analysis Workflows</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5 text-brand" />
                Video Tutorials
              </CardTitle>
              <CardDescription>Step-by-step video guides</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                  <div>
                    <span className="text-sm font-medium block">Data Upload & Management</span>
                    <span className="text-xs text-muted-foreground">5:32 minutes</span>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                  <div>
                    <span className="text-sm font-medium block">Statistical Analysis Tools</span>
                    <span className="text-xs text-muted-foreground">8:15 minutes</span>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                  <div>
                    <span className="text-sm font-medium block">Literature Search Features</span>
                    <span className="text-xs text-muted-foreground">6:42 minutes</span>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent cursor-pointer">
                  <div>
                    <span className="text-sm font-medium block">Comparison & Visualization</span>
                    <span className="text-xs text-muted-foreground">7:28 minutes</span>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-brand" />
                Documentation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-start p-2 h-auto">
                  <div className="text-left">
                    <div className="font-medium text-sm">API Reference</div>
                    <div className="text-xs text-muted-foreground">Complete API documentation</div>
                  </div>
                </Button>
                <Button variant="ghost" className="w-full justify-start p-2 h-auto">
                  <div className="text-left">
                    <div className="font-medium text-sm">User Manual</div>
                    <div className="text-xs text-muted-foreground">Comprehensive user guide</div>
                  </div>
                </Button>
                <Button variant="ghost" className="w-full justify-start p-2 h-auto">
                  <div className="text-left">
                    <div className="font-medium text-sm">Best Practices</div>
                    <div className="text-xs text-muted-foreground">Tips and recommendations</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-brand" />
                Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button className="w-full">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Community Forum
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Report a Bug
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">API Status</span>
                  <Badge variant="secondary">Operational</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Analysis Engine</span>
                  <Badge variant="secondary">Operational</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Literature Search</span>
                  <Badge variant="secondary">Operational</Badge>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  View Status Page
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-b pb-4">
                <h4 className="font-medium mb-2">How do I upload large datasets?</h4>
                <p className="text-sm text-muted-foreground">
                  MetaMiner supports datasets up to 5GB. For larger files, use our chunked upload feature or contact
                  support for enterprise solutions.
                </p>
              </div>
              <div className="border-b pb-4">
                <h4 className="font-medium mb-2">What file formats are supported?</h4>
                <p className="text-sm text-muted-foreground">
                  We support CSV, JSON, Excel, XML, and various scientific data formats including HDF5, NetCDF, and
                  MATLAB files.
                </p>
              </div>
              <div className="border-b pb-4">
                <h4 className="font-medium mb-2">How is my data secured?</h4>
                <p className="text-sm text-muted-foreground">
                  All data is encrypted in transit and at rest. We comply with GDPR, HIPAA, and other data protection
                  regulations. Your data is never shared without explicit permission.
                </p>
              </div>
              <div className="pb-4">
                <h4 className="font-medium mb-2">Can I collaborate with team members?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes! MetaMiner supports team collaboration with role-based access controls, shared workspaces, and
                  real-time collaboration features.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
