import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Brain, Search, Plus, Tag, Clock, Users, Lightbulb } from "lucide-react"

export default function KnowledgePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-white">Knowledge Base</h1>
          <p className="text-muted-foreground">Organize and access your research knowledge, notes, and insights</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4 mb-8">
          <Card className="border-brand/20 hover:border-brand/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5 text-brand" />
                Articles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1 text-brand">156</div>
              <p className="text-sm text-muted-foreground">Saved articles</p>
            </CardContent>
          </Card>

          <Card className="border-brand/20 hover:border-brand/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Brain className="h-5 w-5 text-brand" />
                Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1 text-brand">89</div>
              <p className="text-sm text-muted-foreground">Research notes</p>
            </CardContent>
          </Card>

          <Card className="border-brand/20 hover:border-brand/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Tag className="h-5 w-5 text-brand" />
                Tags
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1 text-brand">24</div>
              <p className="text-sm text-muted-foreground">Categories</p>
            </CardContent>
          </Card>

          <Card className="border-brand/20 hover:border-brand/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="h-5 w-5 text-brand" />
                Shared
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1 text-brand">12</div>
              <p className="text-sm text-muted-foreground">Collaborations</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="mb-6 border-brand/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5 text-brand" />
                    Search Knowledge Base
                  </CardTitle>
                  <Button className="bg-white text-black hover:bg-white/90">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Note
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="Search notes, articles, and insights..."
                  className="text-base border-brand/20 focus:border-brand"
                />
              </CardContent>
            </Card>

            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-brand" />
                  Recent Knowledge Items
                </CardTitle>
                <CardDescription>Your latest notes and saved articles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 hover:border-brand/30 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">Machine Learning Model Evaluation</h3>
                      <Badge variant="secondary" className="bg-brand/20 text-brand">
                        Note
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Key insights on cross-validation techniques and performance metrics for ML models in biomedical
                      applications...
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-brand" />2 hours ago
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="h-3 w-3 text-brand" />
                        machine-learning, evaluation
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:border-brand/30 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">Statistical Significance in Research</h3>
                      <Badge variant="outline" className="bg-brand/20 text-brand">
                        Article
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Comprehensive guide to understanding p-values, confidence intervals, and effect sizes in
                      scientific research...
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-brand" />1 day ago
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="h-3 w-3 text-brand" />
                        statistics, research-methods
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:border-brand/30 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">Data Visualization Best Practices</h3>
                      <Badge variant="secondary" className="bg-brand/20 text-brand">
                        Note
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Collection of principles and examples for creating effective scientific visualizations and
                      charts...
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-brand" />3 days ago
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="h-3 w-3 text-brand" />
                        visualization, design
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:border-brand/30 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">Research Methodology Framework</h3>
                      <Badge variant="outline" className="bg-brand/20 text-brand">
                        Article
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Systematic approach to designing and conducting empirical research in data science and
                      analytics...
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-brand" />1 week ago
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="h-3 w-3 text-brand" />
                        methodology, research
                      </span>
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
                  <Tag className="h-5 w-5 text-brand" />
                  Popular Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-brand/20 text-brand hover:bg-brand/30">
                    machine-learning
                  </Badge>
                  <Badge variant="secondary" className="bg-brand/20 text-brand hover:bg-brand/30">
                    statistics
                  </Badge>
                  <Badge variant="secondary" className="bg-brand/20 text-brand hover:bg-brand/30">
                    visualization
                  </Badge>
                  <Badge variant="secondary" className="bg-brand/20 text-brand hover:bg-brand/30">
                    research-methods
                  </Badge>
                  <Badge variant="secondary" className="bg-brand/20 text-brand hover:bg-brand/30">
                    data-analysis
                  </Badge>
                  <Badge variant="secondary" className="bg-brand/20 text-brand hover:bg-brand/30">
                    biomedical
                  </Badge>
                  <Badge variant="secondary" className="bg-brand/20 text-brand hover:bg-brand/30">
                    deep-learning
                  </Badge>
                  <Badge variant="secondary" className="bg-brand/20 text-brand hover:bg-brand/30">
                    methodology
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-brand/20">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white text-white hover:bg-white hover:text-black bg-transparent"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Note
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white text-white hover:bg-white hover:text-black bg-transparent"
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    Import Article
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white text-white hover:bg-white hover:text-black bg-transparent"
                  >
                    <Tag className="h-4 w-4 mr-2" />
                    Manage Tags
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white text-white hover:bg-white hover:text-black bg-transparent"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Share Knowledge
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
