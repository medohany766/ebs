const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

export interface Instructor {
  id: number
  name: string
  title: string
  bio: string
  email: string
  specializations: string[]
  courses_count: number
  rating: number | null
  students: number
  image: string | null
}

async function fetchFromApi<T>(path: string): Promise<T> {
  const baseUrl = `${API_BASE_URL}${path}`
  const init: RequestInit & { next?: { revalidate: number } } = {
    headers: {
      Accept: "application/json",
    },
  }

  if (typeof window === "undefined") {
    init.next = { revalidate: 60 }
  }

  const response = await fetch(baseUrl, init)

  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

export async function fetchInstructors(): Promise<Instructor[]> {
  return fetchFromApi<Instructor[]>("/instructors")
}

export async function fetchInstructorById(id: number): Promise<Instructor> {
  return fetchFromApi<Instructor>(`/instructors/${id}`)
}
