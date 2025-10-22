import Link from "next/link"
import type { JournalEntry } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

interface EntryCardProps {
  entry: JournalEntry
}

const moodEmojis = {
  Happy: "😊",
  Calm: "😌",
  Anxious: "😰",
  Low: "😔",
}

export function EntryCard({ entry }: EntryCardProps) {
  return (
    <Link href={`/entry/${entry.id}`}>
      <Card className="hover:border-primary transition-colors cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <CardTitle className="text-lg">{entry.title}</CardTitle>
            <span className="text-2xl">{moodEmojis[entry.mood]}</span>
          </div>
          <p className="text-sm text-muted-foreground">{format(entry.createdAt, "MMM d, yyyy • h:mm a")}</p>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{entry.content}</p>
          {entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
