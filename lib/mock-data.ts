export type Mood = "Happy" | "Calm" | "Anxious" | "Low"
export type Privacy = "private" | "shared" | "public"

export interface JournalEntry {
  id: string
  title: string
  content: string
  mood: Mood
  tags: string[]
  privacy: Privacy
  createdAt: Date
  updatedAt: Date
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "A Beautiful Morning",
    content: "Woke up feeling refreshed and ready to tackle the day. The sunrise was absolutely stunning.",
    mood: "Happy",
    tags: ["morning", "gratitude", "nature"],
    privacy: "private",
    createdAt: new Date("2025-01-15T08:30:00"),
    updatedAt: new Date("2025-01-15T08:30:00"),
  },
  {
    id: "2",
    title: "Meditation Session",
    content: "Spent 20 minutes meditating today. Feeling centered and peaceful.",
    mood: "Calm",
    tags: ["meditation", "mindfulness"],
    privacy: "shared",
    createdAt: new Date("2025-01-14T18:00:00"),
    updatedAt: new Date("2025-01-14T18:00:00"),
  },
  {
    id: "3",
    title: "Work Stress",
    content: "Deadline approaching and feeling overwhelmed. Need to break tasks into smaller chunks.",
    mood: "Anxious",
    tags: ["work", "stress"],
    privacy: "private",
    createdAt: new Date("2025-01-13T14:30:00"),
    updatedAt: new Date("2025-01-13T14:30:00"),
  },
  {
    id: "4",
    title: "Rainy Day Thoughts",
    content: "Feeling a bit down today. The weather matches my mood.",
    mood: "Low",
    tags: ["weather", "reflection"],
    privacy: "private",
    createdAt: new Date("2025-01-12T10:00:00"),
    updatedAt: new Date("2025-01-12T10:00:00"),
  },
]
