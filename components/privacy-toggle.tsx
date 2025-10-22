"use client"

import type { Privacy } from "@/lib/mock-data"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PrivacyToggleProps {
  value: Privacy
  onChange: (privacy: Privacy) => void
}

export function PrivacyToggle({ value, onChange }: PrivacyToggleProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="privacy">Privacy</Label>
      <Select value={value} onValueChange={(val) => onChange(val as Privacy)}>
        <SelectTrigger id="privacy">
          <SelectValue placeholder="Select privacy level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="private">🔒 Private</SelectItem>
          <SelectItem value="shared">👥 Shared</SelectItem>
          <SelectItem value="public">🌍 Public</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
