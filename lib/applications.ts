export interface Application {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  company?: string
  position?: string
  message?: string
  courseName: string
  courseId?: string
  status: "pending" | "contacted" | "enrolled" | "rejected"
  submittedAt: string
  contactedAt?: string
  notes?: string
}

// Mock database - in production, this would be stored in a real database
export const applicationsDatabase: Application[] = [
  {
    id: "app-001",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@techcorp.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc",
    position: "Senior Manager",
    message: "I'm interested in advancing my leadership skills to prepare for an executive role.",
    courseName: "Strategic Leadership Excellence",
    courseId: "exec-1",
    status: "pending",
    submittedAt: "2025-01-15T10:30:00Z",
  },
  {
    id: "app-002",
    firstName: "Michael",
    lastName: "Chen",
    email: "m.chen@innovate.io",
    phone: "+1 (555) 234-5678",
    company: "Innovate Solutions",
    position: "Product Director",
    message: "Looking to enhance my strategic thinking and decision-making capabilities.",
    courseName: "Advanced Financial Strategy",
    courseId: "exec-2",
    status: "contacted",
    submittedAt: "2025-01-14T14:20:00Z",
    contactedAt: "2025-01-15T09:00:00Z",
    notes: "Scheduled call for Jan 18th",
  },
  {
    id: "app-003",
    firstName: "Emily",
    lastName: "Rodriguez",
    email: "emily.r@startup.com",
    phone: "+1 (555) 345-6789",
    company: "StartUp Ventures",
    position: "Marketing Lead",
    message: "Want to gain digital marketing expertise to drive growth.",
    courseName: "Digital Marketing Specialist",
    courseId: "cred-1",
    status: "pending",
    submittedAt: "2025-01-15T16:45:00Z",
  },
  {
    id: "app-004",
    firstName: "David",
    lastName: "Thompson",
    email: "d.thompson@enterprise.com",
    phone: "+1 (555) 456-7890",
    company: "Enterprise Corp",
    position: "VP Operations",
    message: "Interested in scaling our organization effectively.",
    courseName: "Organizational Scaling & Growth",
    courseId: "corp-1",
    status: "contacted",
    submittedAt: "2025-01-13T11:15:00Z",
    contactedAt: "2025-01-14T10:30:00Z",
    notes: "Very interested, sent enrollment details",
  },
  {
    id: "app-005",
    firstName: "Lisa",
    lastName: "Wang",
    email: "lisa.wang@datatech.com",
    phone: "+1 (555) 567-8901",
    company: "DataTech Analytics",
    position: "Data Analyst",
    message: "Looking to transition into a data-driven decision making role.",
    courseName: "Data Analytics Professional",
    courseId: "cred-2",
    status: "pending",
    submittedAt: "2025-01-15T09:20:00Z",
  },
]

export function getApplicationById(id: string): Application | undefined {
  return applicationsDatabase.find((app) => app.id === id)
}

export function getApplicationsByStatus(status: Application["status"]): Application[] {
  return applicationsDatabase.filter((app) => app.status === status)
}

export function getApplicationStats() {
  return {
    total: applicationsDatabase.length,
    pending: applicationsDatabase.filter((app) => app.status === "pending").length,
    contacted: applicationsDatabase.filter((app) => app.status === "contacted").length,
    enrolled: applicationsDatabase.filter((app) => app.status === "enrolled").length,
    rejected: applicationsDatabase.filter((app) => app.status === "rejected").length,
  }
}
