"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SettingsPage() {
  const [aiMemory, setAiMemory] = useState(true)
  const [timezone, setTimezone] = useState("America/New_York")
  const [promptTime, setPromptTime] = useState("09:00")

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Saving settings:", { aiMemory, timezone, promptTime })
    // TODO: Save to database
  }

  const handleForgetMemory = () => {
    console.log("Forgetting AI memory...")
    // TODO: Implement forget memory
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Settings</h1>
            <p className="text-muted-foreground">Manage your journaling preferences</p>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Memory</CardTitle>
                <CardDescription>Allow AI to remember context from your previous entries</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="ai-memory" className="cursor-pointer">
                    Enable AI Memory
                  </Label>
                  <Switch id="ai-memory" checked={aiMemory} onCheckedChange={setAiMemory} />
                </div>

                <Button type="button" variant="destructive" onClick={handleForgetMemory} disabled={!aiMemory}>
                  Forget Memory
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Daily Prompts</CardTitle>
                <CardDescription>Configure when you'd like to receive journaling prompts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input
                    id="timezone"
                    type="text"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    placeholder="e.g., America/New_York"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prompt-time">Daily Prompt Time</Label>
                  <Input
                    id="prompt-time"
                    type="time"
                    value={promptTime}
                    onChange={(e) => setPromptTime(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Button type="submit" size="lg">
              Save Settings
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
