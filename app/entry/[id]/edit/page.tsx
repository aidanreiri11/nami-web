"use client"

import { useParams, useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { EntryForm } from "@/components/entry-form"
import { mockEntries, type JournalEntry } from "@/lib/mock-data"

export default function EditEntryPage() {
  const params = useParams()
  const router = useRouter()
  const entry = mockEntries.find((e) => e.id === params.id)

  if (!entry) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Entry not found</p>
        </main>
      </div>
    )
  }

  const handleSave = (data: Partial<JournalEntry>) => {
    console.log("Updating entry:", entry.id, data)
    // TODO: Update in database
    router.push(`/entry/${entry.id}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Edit Entry</h1>
            <p className="text-muted-foreground">Update your thoughts and feelings</p>
          </div>

          <EntryForm entry={entry} onSave={handleSave} />
        </div>
      </main>
    </div>
  )
}
