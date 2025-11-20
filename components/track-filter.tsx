"use client"

import { Filter, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Seniority } from "@/lib/courses"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface TrackFilterProps {
  trackName: string
  onSeniorityChange: (seniority: Seniority | undefined) => void
  selectedSeniority?: Seniority
}

export default function TrackFilter({ trackName, onSeniorityChange, selectedSeniority }: TrackFilterProps) {
  const seniorityOptions: { value: Seniority; label: string }[] = [
    { value: "entry", label: "Entry Level" },
    { value: "intermediate", label: "Intermediate" },
    { value: "senior", label: "Senior" },
    { value: "executive", label: "Executive" },
  ]

  return (
    <Card className="p-6 mb-8 bg-secondary/50">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-accent" />
          <h3 className="text-lg font-bold text-foreground">Filter by Experience Level</h3>
        </div>
        {selectedSeniority && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onSeniorityChange(undefined)}
            className="flex items-center gap-1"
          >
            <X size={16} />
            Clear
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {seniorityOptions.map((option) => (
          <Button
            key={option.value}
            variant={selectedSeniority === option.value ? "default" : "outline"}
            size="sm"
            onClick={() => onSeniorityChange(selectedSeniority === option.value ? undefined : option.value)}
            className="bg-transparent"
          >
            {option.label}
          </Button>
        ))}
      </div>
    </Card>
  )
}
