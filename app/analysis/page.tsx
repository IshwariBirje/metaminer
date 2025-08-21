import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, TrendingUp, PieChart, Activity, Play, Settings } from "lucide-react"

export default function AnalysisPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Data Analysis</h1>
          <p className="text-muted-foreground">
            Analyze your research data with advanced statistical and machine learning tools
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="h-5 w-5 text-brand" />
                Statistical Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Descriptive statistics, hypothesis testing, and correlation analysis
              </p>
              <Button className="w-full">
                <Play className="h-4 w-4 mr-2" />
                Run Analysis
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-brand" />
                Trend Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Time series analysis and predictive modeling</p>
              <Button className="w-full">
                <Play className="h-4 w-4 mr-2" />
                Analyze Trends
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <PieChart className="h-5 w-5 text-brand" />
                Clustering
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">K-means, hierarchical, and density-based clustering</p>
              <Button className="w-full">
                <Play className="h-4 w-4 mr-2" />
                Find Clusters
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Recent Analyses
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Correlation Analysis</h4>
                    <p className="text-sm text-muted-foreground">research_data.csv</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Completed</Badge>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Regression Model</h4>
                    <p className="text-sm text-muted-foreground">experiment_results.json</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Running</Badge>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Cluster Analysis</h4>
                    <p className="text-sm text-muted-foreground">survey_data.csv</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge>Completed</Badge>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Analysis Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-brand">24</div>
                    <div className="text-sm text-muted-foreground">Total Analyses</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-brand">8</div>
                    <div className="text-sm text-muted-foreground">Active Jobs</div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Processing Queue</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Statistical Analysis</span>
                      <span className="text-muted-foreground">2 min remaining</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-brand h-2 rounded-full w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
