import Link from "next/link"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

import { Card } from "@/components/ui/card"
import { fetchInstructors } from "@/lib/instructors"
import type { Instructor } from "@/lib/instructors"
import { apiClient } from "@/lib/api"

const founders = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    title: "Co-Founder & Chief Academic Officer",
    bio: "Former Dean of Harvard Business School with 25+ years of executive education experience, specialising in future-ready leadership.",
    image: "SM",
  },
  {
    id: 2,
    name: "James Chen",
    title: "Co-Founder & CEO",
    bio: "Serial entrepreneur and venture capitalist focused on scaling high-impact ventures across technology and education.",
    image: "JC",
  },
  {
    id: 3,
    name: "Dr. Amara Okafor",
    title: "Co-Founder & Chief Innovation Officer",
    bio: "Award-winning strategist who bridges ESG mandates with data-informed innovation for Fortune 500 companies.",
    image: "AO",
  },
]

export default async function LeadershipPage() {
  let faculty: Instructor[] = []
  let advisoryBoard: any[] = []
  
  try {
    faculty = await fetchInstructors()
  } catch (error) {
    console.error("Failed to load faculty:", error)
  }

  try {
    advisoryBoard = await apiClient.getAdvisoryBoardMembers()
  } catch (error) {
    console.error("Failed to load advisory board members:", error)
  }

  return (
    <div className="bg-background">
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-4xl mx-auto text-center space-y-6 text-white">
          <p className="text-sm uppercase tracking-widest text-white/70">Leadership</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white">Meet the People Behind Everest</h1>
          <p className="text-lg text-white/80">
            We combine decades of consulting, institution-building, and executive education to empower leaders who rewrite the rules
            of sustainable growth.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-6xl mx-auto space-y-16 text-foreground">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Founders</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto mt-4">
              A founding team shaped by frontier consulting work, global academic leadership, and policy design across the MENA
              region.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {founders.map((founder) => (
              <Card key={founder.id} className="p-6 text-center space-y-4 bg-white border border-border shadow-sm">
                <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto text-3xl font-bold">
                  {founder.image}
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold text-foreground">{founder.name}</h3>
                  <p className="text-sm text-muted-foreground">{founder.title}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{founder.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-6xl mx-auto space-y-16 text-white">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-white">Advisory Board</h2>
            <p className="text-white/80 max-w-3xl mx-auto">
              Leaders across finance, policy, and talent development who keep Everest bold, relevant, and accountable.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {advisoryBoard.length > 0 ? (
              advisoryBoard.map((member) => (
                <Card key={member.id} className="p-6 text-center space-y-3 bg-white/10 border-white/20">
                  <div className="w-16 h-16 rounded-full bg-white/20 text-white flex items-center justify-center mx-auto text-xl font-semibold">
                    {member.image || member.name.split(" ").map((part: string) => part[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                  <p className="text-sm text-white/80">{member.title}</p>
                  <p className="text-xs text-white/70 uppercase tracking-wide">{member.company}</p>
                </Card>
              ))
            ) : (
              <Card className="col-span-full p-6 text-center text-white/80">
                Advisory board members will be available soon.
              </Card>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-foreground">Faculty</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Featuring academic leads, sector specialists, and mentor-practitioners with real-world credentials.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {faculty.length > 0 ? (
              faculty.map((instructor) => (
                <Card key={instructor.id} className="p-6 text-center space-y-4 bg-white border border-border shadow-sm">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-2xl font-bold text-primary">
                    {instructor.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{instructor.name}</h3>
                    <p className="text-sm text-muted-foreground">{instructor.title}</p>
                  </div>
                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                    <span>{instructor.students.toLocaleString()} students</span>
                    <span>★ {instructor.rating !== null ? instructor.rating.toFixed(1) : "–"}</span>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="col-span-full p-6 text-center text-muted-foreground">
                Faculty information will be available soon.
              </Card>
            )}
          </div>
          <div className="text-center space-y-4">
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Discover our extended leadership bench of governance advisors, faculty, and programme directors shaping the Everest
              experience.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-md px-6 py-3 font-medium hover:opacity-90"
              style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
            >
              Back to About →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

