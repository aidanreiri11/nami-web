"use client"

import type { Mood } from "@/lib/mock-data"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface MoodPickerProps {
  value: Mood
  onChange: (mood: Mood) => void
}

export function MoodPicker({ value, onChange }: MoodPickerProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="mood">Mood</Label>
      <Select value={value} onValueChange={(val) => onChange(val as Mood)}>
        <SelectTrigger id="mood">
          <SelectValue placeholder="Select your mood" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Happy">😊 Happy</SelectItem>
          <SelectItem value="Calm">😌 Calm</SelectItem>
          <SelectItem value="Anxious">😰 Anxious</SelectItem>
          <SelectItem value="Low">😔 Low</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
