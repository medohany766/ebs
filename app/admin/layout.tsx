"use client"

import type React from "react"
import { LogOut } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND } from "@/lib/colors"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    // Skip auth check on login page
    if (pathname === "/admin/login") {
      setIsAuthenticated(true)
      return
    }

    // Check if user is authenticated
    const checkAuth = async () => {
      try {
        await apiClient.getCurrentUser()
        setIsAuthenticated(true)
      } catch (error) {
        setIsAuthenticated(false)
        router.push("/admin/login")
      }
    }

    checkAuth()
  }, [pathname, router])

  const handleLogout = async () => {
    try {
      await apiClient.logout()
      router.push("/admin/login")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  // Show loading or redirect to login
  if (isAuthenticated === false) {
    return null // Will redirect to login
  }

  if (isAuthenticated === null && pathname !== "/admin/login") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 w-full border-b" style={{ backgroundColor: "#ffffff" }}>
        <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/admin" className="flex items-center gap-2">
            <Image
              src="/everest-logo.svg"
              alt="Everest School of Business & Economics"
              width={160}
              height={36}
              className="h-9 w-auto"
              priority
            />
            <span className="ml-2 text-sm text-foreground">Dashboard</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-foreground transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = PRIMARY_DARK_BLUE} onMouseLeave={(e) => e.currentTarget.style.color = ""}>
              View Site
            </Link>
            {pathname !== "/admin/login" && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                style={{
                  backgroundColor: PRIMARY_DARK_BLUE,
                  color: BEIGE_BACKGROUND,
                  borderColor: PRIMARY_DARK_BLUE,
                }}
                className="hover:bg-[#1a234d]"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            )}
          </nav>
        </div>
      </header>

      {pathname !== "/admin/login" && (
        <main className="w-full">{children}</main>
      )}

      {pathname === "/admin/login" && <main>{children}</main>}
    </div>
  )
}
