import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, PenSquare, BookOpen, Settings } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-balance">Welcome back</h1>
            <p className="text-muted-foreground text-lg">Your personal space for reflection and growth</p>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input type="text" placeholder="What's on your mind?" className="pl-12 h-14 text-lg" disabled />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/new-entry" className="block">
              <Button variant="default" size="lg" className="w-full h-24 flex-col gap-2">
                <PenSquare className="h-6 w-6" />
                <span>New Entry</span>
              </Button>
            </Link>

            <Link href="/my-journal" className="block">
              <Button variant="outline" size="lg" className="w-full h-24 flex-col gap-2 bg-transparent">
                <BookOpen className="h-6 w-6" />
                <span>My Journal</span>
              </Button>
            </Link>

            <Link href="/settings" className="block">
              <Button variant="outline" size="lg" className="w-full h-24 flex-col gap-2 bg-transparent">
                <Settings className="h-6 w-6" />
                <span>Settings</span>
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
