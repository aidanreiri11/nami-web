"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { EntryList } from "@/components/entry-list"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockEntries } from "@/lib/mock-data"
import { Search } from "lucide-react"

export default function MyJournalPage() {
  const [searchText, setSearchText] = useState("")
  const [moodFilter, setMoodFilter] = useState<string>("all")

  const filteredEntries = mockEntries.filter((entry) => {
    const matchesSearch =
      entry.title.toLowerCase().includes(searchText.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchText.toLowerCase()) ||
      entry.tags.some((tag) => tag.toLowerCase().includes(searchText.toLowerCase()))

    const matchesMood = moodFilter === "all" || entry.mood === moodFilter

    return matchesSearch && matchesMood
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Journal</h1>
            <p className="text-muted-foreground">
              {mockEntries.length} {mockEntries.length === 1 ? "entry" : "entries"}
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="search">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    type="text"
                    placeholder="Search entries, tags..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mood-filter">Filter by Mood</Label>
                <Select value={moodFilter} onValueChange={setMoodFilter}>
                  <SelectTrigger id="mood-filter">
                    <SelectValue placeholder="All moods" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All moods</SelectItem>
                    <SelectItem value="Happy">😊 Happy</SelectItem>
                    <SelectItem value="Calm">😌 Calm</SelectItem>
                    <SelectItem value="Anxious">😰 Anxious</SelectItem>
                    <SelectItem value="Low">😔 Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <EntryList entries={filteredEntries} />
        </div>
      </main>
    </div>
  )
}
