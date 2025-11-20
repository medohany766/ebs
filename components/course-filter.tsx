"use client"

import { Filter } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Track, Seniority } from "@/lib/courses"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface CourseFilterProps {
  onTrackChange: (track: Track | undefined) => void
  onSeniorityChange: (seniority: Seniority | undefined) => void
  selectedTrack?: Track
  selectedSeniority?: Seniority
}

export default function CourseFilter({
  onTrackChange,
  onSeniorityChange,
  selectedTrack,
  selectedSeniority,
}: CourseFilterProps) {
  const tracks: { value: Track; label: string }[] = [
    { value: "executive", label: "Senior Executive" },
    { value: "credentials", label: "Micro Credentials" },
    { value: "corporate", label: "Corporate Development" },
  ]

  const seniorityLevels: { value: Seniority; label: string }[] = [
    { value: "entry", label: "Entry Level (0-2 yrs)" },
    { value: "intermediate", label: "Intermediate (3-7 yrs)" },
    { value: "senior", label: "Senior (8-15 yrs)" },
    { value: "executive", label: "Executive (15+ yrs)" },
  ]

  return (
    <Card className="p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Filter size={20} className="text-accent" />
        <h3 className="text-lg font-bold text-foreground">Filter Courses</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Track Filter */}
        <div>
          <h4 className="font-semibold text-foreground mb-3">Track</h4>
          <div className="space-y-2">
            <Button
              variant={selectedTrack === undefined ? "default" : "outline"}
              className="w-full justify-start bg-transparent"
              onClick={() => onTrackChange(undefined)}
            >
              All Tracks
            </Button>
            {tracks.map((track) => (
              <Button
                key={track.value}
                variant={selectedTrack === track.value ? "default" : "outline"}
                className="w-full justify-start bg-transparent"
                onClick={() => onTrackChange(track.value)}
              >
                {track.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Seniority Filter */}
        <div>
          <h4 className="font-semibold text-foreground mb-3">Experience Level</h4>
          <div className="space-y-2">
            <Button
              variant={selectedSeniority === undefined ? "default" : "outline"}
              className="w-full justify-start bg-transparent"
              onClick={() => onSeniorityChange(undefined)}
            >
              All Levels
            </Button>
            {seniorityLevels.map((level) => (
              <Button
                key={level.value}
                variant={selectedSeniority === level.value ? "default" : "outline"}
                className="w-full justify-start bg-transparent"
                onClick={() => onSeniorityChange(level.value)}
              >
                {level.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Clear Filters Button */}
      {(selectedTrack || selectedSeniority) && (
        <Button
          variant="outline"
          className="w-full mt-6 bg-transparent"
          onClick={() => {
            onTrackChange(undefined)
            onSeniorityChange(undefined)
          }}
        >
          Clear Filters
        </Button>
      )}
    </Card>
  )
}
