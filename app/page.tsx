"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Footer } from "@/components/layout/footer"
import { Search, FileText, Zap, Shield, Network, GitCompare, TrendingUp, Clock, Target } from "lucide-react"
import Link from "next/link"
import Header from "@/components/layout/header"

const topicChips = [
  "LLMs",
  "Computer Vision",
  "Bioinformatics",
  "Cybersecurity",
  "Healthcare AI",
  "Robotics",
  "Machine Learning",
  "NLP",
]

const metrics = [
  { label: "Documents Processed", value: "12,847", icon: FileText, change: "+12%" },
  { label: "Accuracy Rate", value: "94.2%", icon: Target, change: "+2.1%" },
  { label: "Academic Score", value: "87.5", icon: TrendingUp, change: "+5.3%" },
  { label: "Avg Response Time", value: "1.2s", icon: Clock, change: "-0.3s" },
]

const features = [
  {
    title: "AI-Powered Analysis",
    description: "Advanced NLP and machine learning for deep document understanding",
    icon: Network,
  },
  {
    title: "Multi-Source Search",
    description: "Search across Google Scholar, arXiv, PubMed, and more",
    icon: Search,
  },
  {
    title: "Lightning Fast",
    description: "Process thousands of documents in seconds with optimized algorithms",
    icon: Zap,
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade encryption and compliance with academic standards",
    icon: Shield,
  },
  {
    title: "Knowledge Graphs",
    description: "Build connected networks of research concepts and relationships",
    icon: Network,
  },
  {
    title: "Document Comparison",
    description: "Side-by-side analysis of research papers and findings",
    icon: GitCompare,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
    

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-brand">Meta</span>Miner
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Smart web scraping agent for scientific research paper analysis & knowledge base construction
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-brand hover:bg-brand/90 text-brand-foreground">
              <Link href="/analysis">Start Analysis</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/literature">Search Papers</Link>
            </Button>
          </div>

          {/* Topic Chips */}
          <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
            {topicChips.map((topic) => (
              <Badge
                key={topic}
                variant="secondary"
                className="cursor-pointer hover:bg-brand hover:text-brand-foreground transition-colors"
              >
                {topic}
              </Badge>
            ))}
          </div>
        </section>

        {/* Metrics Section */}
        <section className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric) => {
              const Icon = metric.icon
              return (
                <Card key={metric.label}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{metric.label}</p>
                        <p className="text-2xl font-bold">{metric.value}</p>
                        <p className="text-sm text-brand">{metric.change}</p>
                      </div>
                      <Icon className="h-8 w-8 text-brand" />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16">
          <h2 className="text-3xl font-bold text-center mb-12">Powerful Research Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-brand/10">
                        <Icon className="h-6 w-6 text-brand" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
