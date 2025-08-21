import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, FileText, Database, ImageIcon, Plus, CheckCircle } from "lucide-react"

export default function UploadPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Upload Data</h1>
          <p className="text-muted-foreground">Upload your research data, documents, and datasets for analysis</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-white hover:border-white/60 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-brand" />
                Documents
              </CardTitle>
              <CardDescription>Upload research papers, PDFs, and text documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-white hover:border-white/60 rounded-lg p-8 text-center transition-colors">
                <Upload className="h-12 w-12 mx-auto mb-4 text-brand" />
                <p className="text-sm text-muted-foreground mb-4">Drag and drop files here, or click to browse</p>
                <Button className="bg-white text-black hover:bg-white/90">Choose Files</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white hover:border-white/60 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-brand" />
                Datasets
              </CardTitle>
              <CardDescription>Upload CSV, JSON, and other structured data files</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-white hover:border-white/60 rounded-lg p-8 text-center transition-colors">
                <Database className="h-12 w-12 mx-auto mb-4 text-brand" />
                <p className="text-sm text-muted-foreground mb-4">Supported formats: CSV, JSON, Excel, XML</p>
                <Button className="bg-white text-black hover:bg-white/90">Upload Dataset</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white hover:border-white/60 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-brand" />
                Images & Media
              </CardTitle>
              <CardDescription>Upload images, charts, and multimedia content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-white hover:border-white/60 rounded-lg p-8 text-center transition-colors">
                <ImageIcon className="h-12 w-12 mx-auto mb-4 text-brand" />
                <p className="text-sm text-muted-foreground mb-4">PNG, JPG, SVG, and video files</p>
                <Button className="bg-white text-black hover:bg-white/90">Upload Media</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-brand" />
                Recent Uploads
              </CardTitle>
              <CardDescription>Your recently uploaded files and datasets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded border hover:border-brand/30 transition-colors">
                  <span className="text-sm">research_data.csv</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand"></div>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-2 rounded border hover:border-brand/30 transition-colors">
                  <span className="text-sm">literature_review.pdf</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand"></div>
                    <span className="text-xs text-muted-foreground">1 day ago</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-2 rounded border hover:border-brand/30 transition-colors">
                  <span className="text-sm">experiment_results.json</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand"></div>
                    <span className="text-xs text-muted-foreground">3 days ago</span>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full mt-4 border-white text-white hover:bg-white hover:text-black bg-transparent"
              >
                <Plus className="h-4 w-4 mr-2" />
                View All Uploads
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
