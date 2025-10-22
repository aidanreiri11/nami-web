"use client"

import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { EntryForm } from "@/components/entry-form"
import type { JournalEntry } from "@/lib/mock-data"

export default function NewEntryPage() {
  const router = useRouter()

  const handleSave = (data: Partial<JournalEntry>) => {
    console.log("Saving new entry:", data)
    // TODO: Save to database
    router.push("/my-journal")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">New Entry</h1>
            <p className="text-muted-foreground">Capture your thoughts and feelings</p>
          </div>

          <EntryForm onSave={handleSave} />
        </div>
      </main>
    </div>
  )
}
