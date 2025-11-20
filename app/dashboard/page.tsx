"use client"

import { useState } from "react"
import { LogOut, Menu, X, CrossIcon as ProgressIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Sidebar from "@/components/dashboard/sidebar"
import EnrolledCourses from "@/components/dashboard/enrolled-courses"
import ProgressOverview from "@/components/dashboard/progress-overview"
import RecommendedCourses from "@/components/dashboard/recommended-courses"

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Mock user data
  const user = {
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    enrolledPrograms: 2,
    completedPrograms: 1,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
              SJ
            </div>
            <div>
              <p className="font-semibold text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-6xl">
            {/* Welcome Section */}
            <section className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {user.name.split(" ")[0]}!</h1>
              <p className="text-muted-foreground">Here's your learning progress and upcoming courses.</p>
            </section>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Active Programs</p>
                    <p className="text-3xl font-bold text-foreground">{user.enrolledPrograms}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-primary/10">
                    <ProgressIcon className="text-primary" size={24} />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Total Progress</p>
                    <p className="text-3xl font-bold text-foreground">42%</p>
                  </div>
                  <div className="p-2 rounded-lg bg-accent/10">
                    <ProgressIcon className="text-accent" size={24} />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Completed</p>
                    <p className="text-3xl font-bold text-foreground">{user.completedPrograms}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-primary/10">
                    <ProgressIcon className="text-primary" size={24} />
                  </div>
                </div>
              </Card>
            </div>

            {/* Enrolled Courses */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">Your Courses</h2>
              <EnrolledCourses />
            </section>

            {/* Progress Overview */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">Learning Progress</h2>
              <ProgressOverview />
            </section>

            {/* Recommended Courses */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-6">Recommended For You</h2>
              <RecommendedCourses />
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
