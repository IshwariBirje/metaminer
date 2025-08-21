import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span className="text-sm text-muted-foreground">
              © 2024 <span className="text-brand">Meta</span>Miner. All rights reserved.
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
              Terms
            </Link>
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy
            </Link>
            <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </Link>
            <span className="text-sm text-muted-foreground">v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
