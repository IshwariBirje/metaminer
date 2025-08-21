import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, ExternalLink, Filter, Star, Download, Sparkles } from "lucide-react"

export default function LiteraturePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-white">Literature Search</h1>
          <p className="text-muted-foreground">Search and discover relevant research papers and publications</p>
        </div>

        <Card className="mb-8 border-brand/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-brand" />
              Search Literature
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Enter keywords, authors, or DOI..."
                  className="text-base border-brand/20 focus:border-brand"
                />
              </div>
              <Button className="bg-white text-black hover:bg-white/90">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black bg-transparent"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-brand" />
                  Search Results
                </CardTitle>
                <CardDescription>Found 1,247 papers matching your criteria</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-b pb-4 hover:bg-brand/5 p-2 rounded transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg leading-tight">
                        Machine Learning Approaches in Biomedical Data Analysis
                      </h3>
                      <Button variant="ghost" size="sm" className="text-brand hover:bg-brand/20">
                        <Star className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">Smith, J., Johnson, A., Williams, R. et al.</p>
                    <p className="text-sm mb-3">
                      This comprehensive review examines the application of machine learning techniques in biomedical
                      data analysis, focusing on recent advances in deep learning...
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="bg-brand/20 text-brand">
                        Nature Medicine
                      </Badge>
                      <Badge variant="outline">2024</Badge>
                      <Badge variant="outline">Cited 156 times</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Paper
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>

                  <div className="border-b pb-4 hover:bg-brand/5 p-2 rounded transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg leading-tight">
                        Statistical Methods for High-Dimensional Data Mining
                      </h3>
                      <Button variant="ghost" size="sm" className="text-brand hover:bg-brand/20">
                        <Star className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">Chen, L., Rodriguez, M., Thompson, K.</p>
                    <p className="text-sm mb-3">
                      A systematic approach to analyzing high-dimensional datasets using advanced statistical methods
                      and dimensionality reduction techniques...
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="bg-brand/20 text-brand">
                        Journal of Statistical Software
                      </Badge>
                      <Badge variant="outline">2023</Badge>
                      <Badge variant="outline">Cited 89 times</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Paper
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>

                  <div className="border-b pb-4 hover:bg-brand/5 p-2 rounded transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg leading-tight">
                        Comparative Analysis of Data Visualization Techniques
                      </h3>
                      <Button variant="ghost" size="sm" className="text-brand hover:bg-brand/20">
                        <Star className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">Davis, P., Kumar, S., Anderson, B.</p>
                    <p className="text-sm mb-3">
                      An evaluation of different visualization methods for complex datasets, including interactive and
                      static approaches...
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="bg-brand/20 text-brand">
                        IEEE Transactions
                      </Badge>
                      <Badge variant="outline">2024</Badge>
                      <Badge variant="outline">Cited 42 times</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Paper
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="mb-6 border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-brand" />
                  Saved Papers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg hover:border-brand/30 transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-brand"></div>
                      <h4 className="font-medium text-sm">Deep Learning in Healthcare</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">Nature • 2024</p>
                  </div>
                  <div className="p-3 border rounded-lg hover:border-brand/30 transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-brand"></div>
                      <h4 className="font-medium text-sm">Statistical Inference Methods</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">JASA • 2023</p>
                  </div>
                  <div className="p-3 border rounded-lg hover:border-brand/30 transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-brand"></div>
                      <h4 className="font-medium text-sm">Data Mining Algorithms</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">ACM • 2024</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 border-white text-white hover:bg-white hover:text-black bg-transparent"
                  size="sm"
                >
                  View All Saved
                </Button>
              </CardContent>
            </Card>

            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle>Search Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Publication Year</h4>
                    <div className="space-y-1">
                      <label className="flex items-center space-x-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>2024 (342)</span>
                      </label>
                      <label className="flex items-center space-x-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>2023 (456)</span>
                      </label>
                      <label className="flex items-center space-x-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>2022 (289)</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Journal</h4>
                    <div className="space-y-1">
                      <label className="flex items-center space-x-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Nature (45)</span>
                      </label>
                      <label className="flex items-center space-x-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Science (38)</span>
                      </label>
                      <label className="flex items-center space-x-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>IEEE (67)</span>
                      </label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
