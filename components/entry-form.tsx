"use client"

import type React from "react"

import { useState } from "react"
import type { JournalEntry, Mood, Privacy } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MoodPicker } from "./mood-picker"
import { TagInput } from "./tag-input"
import { PrivacyToggle } from "./privacy-toggle"

interface EntryFormProps {
  entry?: JournalEntry
  onSave: (data: Partial<JournalEntry>) => void
}

export function EntryForm({ entry, onSave }: EntryFormProps) {
  const [title, setTitle] = useState(entry?.title || "")
  const [content, setContent] = useState(entry?.content || "")
  const [mood, setMood] = useState<Mood>(entry?.mood || "Calm")
  const [tags, setTags] = useState<string[]>(entry?.tags || [])
  const [privacy, setPrivacy] = useState<Privacy>(entry?.privacy || "private")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      title,
      content,
      mood,
      tags,
      privacy,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          type="text"
          placeholder="Give your entry a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>
        <Textarea
          id="content"
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={12}
          required
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <MoodPicker value={mood} onChange={setMood} />
        <PrivacyToggle value={privacy} onChange={setPrivacy} />
      </div>

      <TagInput tags={tags} onChange={setTags} />

      <Button type="submit" size="lg" className="w-full md:w-auto">
        Save Entry
      </Button>
    </form>
  )
}
