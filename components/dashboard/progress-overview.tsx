"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const progressData = [
  { week: "Week 1", progress: 10 },
  { week: "Week 2", progress: 18 },
  { week: "Week 3", progress: 25 },
  { week: "Week 4", progress: 32 },
  { week: "Week 5", progress: 38 },
  { week: "Week 6", progress: 42 },
]

const skillsData = [
  { name: "Leadership", value: 75 },
  { name: "Strategy", value: 68 },
  { name: "Analytics", value: 82 },
  { name: "Communication", value: 90 },
]

export default function ProgressOverview() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Learning Progress Chart */}
      <Card className="p-6">
        <h3 className="font-bold text-foreground mb-4">Learning Progress</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="week" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="progress"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={{ fill: "var(--color-primary)", r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Skills Development Chart */}
      <Card className="p-6">
        <h3 className="font-bold text-foreground mb-4">Skills Development</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={skillsData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis type="number" stroke="var(--color-muted-foreground)" />
            <YAxis dataKey="name" type="category" stroke="var(--color-muted-foreground)" width={100} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="value" fill="var(--color-accent)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
