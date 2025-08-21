import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GitCompare, BarChart3, TrendingUp, ArrowRight, Plus, X } from "lucide-react"

export default function ComparePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Compare & Analyze</h1>
          <p className="text-muted-foreground">Compare datasets, models, and research findings side by side</p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitCompare className="h-5 w-5" />
              Setup Comparison
            </CardTitle>
            <CardDescription>Select datasets, models, or analyses to compare</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="text-sm font-medium mb-2 block">Dataset A</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="research_data">research_data.csv</SelectItem>
                    <SelectItem value="experiment_results">experiment_results.json</SelectItem>
                    <SelectItem value="survey_data">survey_data.csv</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end justify-center">
                <ArrowRight className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Dataset B</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="control_group">control_group.csv</SelectItem>
                    <SelectItem value="validation_set">validation_set.json</SelectItem>
                    <SelectItem value="baseline_data">baseline_data.csv</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button>
                <GitCompare className="h-4 w-4 mr-2" />
                Start Comparison
              </Button>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Dataset
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Statistical Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Metric</div>
                    <div className="font-medium">Mean</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Dataset A</div>
                    <div className="font-medium text-brand">45.7</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Dataset B</div>
                    <div className="font-medium">42.3</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="font-medium">Std Dev</div>
                  <div className="text-brand">8.2</div>
                  <div>9.1</div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="font-medium">Median</div>
                  <div className="text-brand">44.1</div>
                  <div>41.8</div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="font-medium">P-value</div>
                  <div className="col-span-2">
                    <Badge variant="secondary">0.032</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Accuracy</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div className="bg-brand h-2 rounded-full w-4/5"></div>
                    </div>
                    <span className="text-sm font-medium">85%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Precision</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div className="bg-brand h-2 rounded-full w-3/4"></div>
                    </div>
                    <span className="text-sm font-medium">78%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Recall</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div className="bg-brand h-2 rounded-full w-5/6"></div>
                    </div>
                    <span className="text-sm font-medium">82%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">F1-Score</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div className="bg-brand h-2 rounded-full w-4/5"></div>
                    </div>
                    <span className="text-sm font-medium">80%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Comparisons</CardTitle>
            <CardDescription>Your previous comparison analyses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium mb-1">Model Performance Comparison</h4>
                  <p className="text-sm text-muted-foreground">Random Forest vs SVM on research_data.csv</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary">Completed</Badge>
                    <Badge variant="outline">Statistical Test</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    View Results
                  </Button>
                  <Button variant="ghost" size="sm">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium mb-1">Dataset Distribution Analysis</h4>
                  <p className="text-sm text-muted-foreground">Training vs Validation set characteristics</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary">Completed</Badge>
                    <Badge variant="outline">Descriptive Stats</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    View Results
                  </Button>
                  <Button variant="ghost" size="sm">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium mb-1">Feature Importance Comparison</h4>
                  <p className="text-sm text-muted-foreground">Different algorithms on the same feature set</p>
                  <div className="flex gap-2 mt-2">
                    <Badge>Running</Badge>
                    <Badge variant="outline">Feature Analysis</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    View Progress
                  </Button>
                  <Button variant="ghost" size="sm">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
