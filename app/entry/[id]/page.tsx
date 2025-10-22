"use client"

import { useParams, useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockEntries } from "@/lib/mock-data"
import { format } from "date-fns"
import { Edit, Trash2, Lock, Users, Globe } from "lucide-react"

const moodEmojis = {
  Happy: "😊",
  Calm: "😌",
  Anxious: "😰",
  Low: "😔",
}

const privacyIcons = {
  private: Lock,
  shared: Users,
  public: Globe,
}

export default function EntryDetailPage() {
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

  const handleEdit = () => {
    console.log("Editing entry:", entry.id)
    router.push(`/entry/${entry.id}/edit`)
  }

  const handleDelete = () => {
    console.log("Deleting entry:", entry.id)
    // TODO: Delete from database
    router.push("/my-journal")
  }

  const PrivacyIcon = privacyIcons[entry.privacy]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => router.back()}>
              ← Back
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleEdit}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button variant="destructive" size="sm" onClick={handleDelete}>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4 mb-2">
                <CardTitle className="text-2xl">{entry.title}</CardTitle>
                <span className="text-4xl">{moodEmojis[entry.mood]}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{format(entry.createdAt, "MMMM d, yyyy • h:mm a")}</span>
                <div className="flex items-center gap-1">
                  <PrivacyIcon className="h-3 w-3" />
                  <span className="capitalize">{entry.privacy}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="prose prose-sm max-w-none">
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">{entry.content}</p>
              </div>

              {entry.tags.length > 0 && (
                <div className="pt-4 border-t border-border">
                  <div className="flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
