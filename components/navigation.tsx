import Link from "next/link"

export function Navigation() {
  return (
    <nav className="border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center gap-6">
          <Link href="/" className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
            Nami
          </Link>
          <div className="flex gap-6 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/my-journal" className="text-muted-foreground hover:text-foreground transition-colors">
              My Journal
            </Link>
            <Link href="/new-entry" className="text-muted-foreground hover:text-foreground transition-colors">
              New Entry
            </Link>
            <Link href="/settings" className="text-muted-foreground hover:text-foreground transition-colors">
              Settings
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
