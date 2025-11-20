"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Track, Seniority } from "@/lib/courses"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function QuickCourseFilter() {
  const router = useRouter()
  const [selectedTracks, setSelectedTracks] = useState<Track[]>([])
  const [selectedLevels, setSelectedLevels] = useState<Seniority[]>([])

  const baseButtonStyle = { backgroundColor: PRIMARY_DARK_BLUE }
  const baseButtonClass = "text-white border-0 hover:opacity-90"

  const tracks: { value: Track; label: string }[] = [
    { value: "executive", label: "Senior Executive" },
    { value: "credentials", label: "Micro Credentials" },
    { value: "corporate", label: "Corporate Development" },
  ]

  const levels: { value: Seniority; label: string }[] = [
    { value: "entry", label: "Entry Level" },
    { value: "intermediate", label: "Intermediate" },
    { value: "senior", label: "Senior" },
    { value: "executive", label: "Executive" },
  ]

  const toggleTrack = (track: Track) => {
    setSelectedTracks((prev) => (prev.includes(track) ? prev.filter((t) => t !== track) : [...prev, track]))
  }

  const toggleLevel = (level: Seniority) => {
    setSelectedLevels((prev) => (prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]))
  }

  const handleBrowseCourses = () => {
    const params = new URLSearchParams()
    if (selectedTracks.length > 0) params.set("tracks", selectedTracks.join(","))
    if (selectedLevels.length > 0) params.set("levels", selectedLevels.join(","))
    router.push(`/courses?${params.toString()}`)
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Find Your Perfect Course</h2>
          <p className="text-muted-foreground text-lg">
            Filter by track and experience level to discover courses tailored to your goals
          </p>
        </div>

        <Card className="p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Select Tracks</label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className={`w-full justify-between ${baseButtonClass}`} style={baseButtonStyle}>
                    <span>
                      {selectedTracks.length === 0
                        ? "Select tracks..."
                        : `${selectedTracks.length} track${selectedTracks.length > 1 ? "s" : ""} selected`}
                    </span>
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[300px]">
                  {tracks.map((track) => (
                    <DropdownMenuCheckboxItem
                      key={track.value}
                      checked={selectedTracks.includes(track.value)}
                      onCheckedChange={() => toggleTrack(track.value)}
                    >
                      {track.label}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              {selectedTracks.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedTracks.map((track) => (
                    <span key={track} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {tracks.find((t) => t.value === track)?.label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Experience Levels</label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className={`w-full justify-between ${baseButtonClass}`} style={baseButtonStyle}>
                    <span>
                      {selectedLevels.length === 0
                        ? "Select levels..."
                        : `${selectedLevels.length} level${selectedLevels.length > 1 ? "s" : ""} selected`}
                    </span>
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[300px]">
                  {levels.map((level) => (
                    <DropdownMenuCheckboxItem
                      key={level.value}
                      checked={selectedLevels.includes(level.value)}
                      onCheckedChange={() => toggleLevel(level.value)}
                    >
                      {level.label}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              {selectedLevels.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedLevels.map((level) => (
                    <span key={level} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {levels.find((l) => l.value === level)?.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Browse Button */}
          <Button size="lg" className={`w-full gap-2 ${baseButtonClass}`} style={baseButtonStyle} onClick={handleBrowseCourses}>
            <Search size={20} />
            Browse Courses
            {(selectedTracks.length > 0 || selectedLevels.length > 0) && (
              <span className="ml-1">
                ({selectedTracks.length} track{selectedTracks.length !== 1 ? "s" : ""}, {selectedLevels.length} level
                {selectedLevels.length !== 1 ? "s" : ""})
              </span>
            )}
          </Button>

          {/* Clear Filters */}
          {(selectedTracks.length > 0 || selectedLevels.length > 0) && (
            <Button
              variant="ghost"
              className={`w-full mt-3 ${baseButtonClass}`}
              style={baseButtonStyle}
              onClick={() => {
                setSelectedTracks([])
                setSelectedLevels([])
              }}
            >
              Clear Selection
            </Button>
          )}
        </Card>
      </div>
    </section>
  )
}
