const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

class ApiClient {
  private baseURL: string
  private token: string | null = null

  constructor(baseURL: string) {
    this.baseURL = baseURL
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token')
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    const isFormData = options.body instanceof FormData
    const headers: HeadersInit = {
      ...(!isFormData ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    }

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    const parseResponse = async () => {
      const text = await response.text()
      if (!text) return undefined as T
      try {
        return JSON.parse(text) as T
      } catch {
        return undefined as T
      }
    }

    if (!response.ok) {
      const errorData = ((await parseResponse()) as any) || { error: 'An error occurred' }
      const errorMessage = errorData.error || errorData.message || errorData.errors?.join(', ') || `HTTP error! status: ${response.status}`
      const error = new Error(errorMessage)
      ;(error as any).status = response.status
      ;(error as any).data = errorData
      throw error
    }

    if (response.status === 204) {
      return undefined as T
    }

    return parseResponse()
  }

  setToken(token: string | null) {
    this.token = token
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('auth_token', token)
      } else {
        localStorage.removeItem('auth_token')
      }
    }
  }

  // Authentication
  async login(email: string, password: string) {
    const response = await this.request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    this.setToken(response.token)
    return response
  }

  async logout() {
    await this.request('/auth/logout', { method: 'POST' })
    this.setToken(null)
  }

  async getCurrentUser() {
    return this.request<{ user: any }>('/auth/me')
  }

  // Courses
  async getCourses(filters?: { track?: string; seniority?: string; segment?: string; industry_focus_key?: string }) {
    const params = new URLSearchParams()
    if (filters?.track) params.append('track', filters.track)
    if (filters?.seniority) params.append('seniority', filters.seniority)
    if (filters?.segment) params.append('segment', filters.segment)
    if (filters?.industry_focus_key) params.append('industry_focus_key', filters.industry_focus_key)
    const query = params.toString()
    return this.request<any[]>(`/courses${query ? `?${query}` : ''}`)
  }

  async getCourse(id: string) {
    return this.request<any>(`/courses/${id}`)
  }

  // Instructors
  async getInstructors() {
    return this.request<any[]>('/instructors')
  }

  async getInstructor(id: string) {
    return this.request<any>(`/instructors/${id}`)
  }

  // Blog Posts
  async getBlogPosts(filters?: { category?: string; featured?: boolean; search?: string }) {
    const params = new URLSearchParams()
    if (filters?.category) params.append('category', filters.category)
    if (filters?.featured) params.append('featured', 'true')
    if (filters?.search) params.append('search', filters.search)
    const query = params.toString()
    return this.request<any[]>(`/blog${query ? `?${query}` : ''}`)
  }

  async getBlogPost(slug: string) {
    return this.request<any>(`/blog/${slug}`)
  }

  // Applications
  async createApplication(data: {
    course_id?: number
    course_name?: string
    first_name: string
    last_name: string
    email: string
    phone: string
    company?: string
    position?: string
    message?: string
  }) {
    return this.request<any>('/applications', {
      method: 'POST',
      body: JSON.stringify({ application: data }),
    })
  }

  // Consultations
  async createConsultation(data: {
    full_name: string
    work_email: string
    company_name?: string
    industry?: string
    company_size?: string
    interested_in?: string[]
    preferred_time?: string
    additional_comments?: string
  }) {
    return this.request<any>('/consultations', {
      method: 'POST',
      body: JSON.stringify({ consultation: data }),
    })
  }

  // Contact Requests
  async createContactRequest(data: {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
  }) {
    return this.request<any>('/contact_requests', {
      method: 'POST',
      body: JSON.stringify({ contact_request: data }),
    })
  }

  // Newsletter Subscriptions
  async createNewsletterSubscription(email: string) {
    return this.request<any>('/newsletter_subscriptions', {
      method: 'POST',
      body: JSON.stringify({ newsletter_subscription: { email } }),
    })
  }

  // Admin APIs
  async adminGetCourses() {
    return this.request<any[]>('/admin/courses')
  }

  async adminGetCourse(id: number) {
    return this.request<any>(`/admin/courses/${id}`)
  }

  async adminCreateCourse(data: FormData) {
    return this.request<any>('/admin/courses', {
      method: 'POST',
      body: data,
    })
  }

  async adminUpdateCourse(id: number, data: FormData) {
    return this.request<any>(`/admin/courses/${id}`, {
      method: 'PUT',
      body: data,
    })
  }

  async adminDeleteCourse(id: number) {
    return this.request(`/admin/courses/${id}`, {
      method: 'DELETE',
    })
  }

  async adminGetInstructors() {
    return this.request<any[]>('/admin/instructors')
  }

  async adminCreateInstructor(data: any) {
    return this.request<any>('/admin/instructors', {
      method: 'POST',
      body: JSON.stringify({ instructor: data }),
    })
  }

  async adminUpdateInstructor(id: number, data: any) {
    return this.request<any>(`/admin/instructors/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ instructor: data }),
    })
  }

  async adminDeleteInstructor(id: number) {
    return this.request(`/admin/instructors/${id}`, {
      method: 'DELETE',
    })
  }

  // Advisory Board Members (Public)
  async getAdvisoryBoardMembers() {
    return this.request<any[]>('/advisory_board_members')
  }

  // Advisory Board Members (Admin)
  async adminGetAdvisoryBoardMembers() {
    return this.request<any[]>('/admin/advisory_board_members')
  }

  async adminGetAdvisoryBoardMember(id: number) {
    return this.request<any>(`/admin/advisory_board_members/${id}`)
  }

  async adminCreateAdvisoryBoardMember(data: {
    name: string
    title: string
    company: string
    image?: string
    bio?: string
  }) {
    return this.request<any>('/admin/advisory_board_members', {
      method: 'POST',
      body: JSON.stringify({ advisory_board_member: data }),
    })
  }

  async adminUpdateAdvisoryBoardMember(id: number, data: {
    name?: string
    title?: string
    company?: string
    image?: string
    bio?: string
  }) {
    return this.request<any>(`/admin/advisory_board_members/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ advisory_board_member: data }),
    })
  }

  async adminDeleteAdvisoryBoardMember(id: number) {
    return this.request(`/admin/advisory_board_members/${id}`, {
      method: 'DELETE',
    })
  }

  // Industry Focuses
  async adminGetIndustryFocuses() {
    return this.request<any[]>('/admin/industry_focuses')
  }

  async adminGetIndustryFocus(id: number) {
    return this.request<any>(`/admin/industry_focuses/${id}`)
  }

  async adminCreateIndustryFocus(data: {
    key: string
    name: string
    description?: string
    icon_name?: string
  }) {
    return this.request<any>('/admin/industry_focuses', {
      method: 'POST',
      body: JSON.stringify({ industry_focus: data }),
    })
  }

  async adminUpdateIndustryFocus(id: number, data: {
    key?: string
    name?: string
    description?: string
    icon_name?: string
  }) {
    return this.request<any>(`/admin/industry_focuses/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ industry_focus: data }),
    })
  }

  async adminDeleteIndustryFocus(id: number) {
    return this.request(`/admin/industry_focuses/${id}`, {
      method: 'DELETE',
    })
  }

  async adminGetBlogPosts() {
    return this.request<any[]>('/admin/blog_posts')
  }

  async adminCreateBlogPost(data: FormData) {
    return this.request<any>('/admin/blog_posts', {
      method: 'POST',
      body: data,
    })
  }

  async adminGetBlogPost(id: number) {
    return this.request<any>(`/admin/blog_posts/${id}`)
  }

  async adminUpdateBlogPost(id: number, data: FormData) {
    return this.request<any>(`/admin/blog_posts/${id}`, {
      method: 'PUT',
      body: data,
    })
  }

  async adminDeleteBlogPost(id: number) {
    return this.request(`/admin/blog_posts/${id}`, {
      method: 'DELETE',
    })
  }

  async adminGetApplications(filters?: { status?: string; search?: string }) {
    const params = new URLSearchParams()
    if (filters?.status) params.append('status', filters.status)
    if (filters?.search) params.append('search', filters.search)
    const query = params.toString()
    return this.request<any[]>(`/admin/applications${query ? `?${query}` : ''}`)
  }

  async adminGetApplication(id: number) {
    return this.request<any>(`/admin/applications/${id}`)
  }

  async adminUpdateApplication(id: number, data: { status?: string; notes?: string; contacted_at?: string }) {
    return this.request<any>(`/admin/applications/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ application: data }),
    })
  }

  async adminGetApplicationStats() {
    return this.request<any>('/admin/applications/stats')
  }

  async adminGetConsultations() {
    return this.request<any[]>('/admin/consultations')
  }

  async adminGetConsultation(id: number) {
    return this.request<any>(`/admin/consultations/${id}`)
  }

  async adminUpdateConsultation(id: number, data: any) {
    return this.request<any>(`/admin/consultations/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ consultation: data }),
    })
  }

  async adminGetContactRequests(filters?: { status?: string; search?: string }) {
    const params = new URLSearchParams()
    if (filters?.status) params.append('status', filters.status)
    if (filters?.search) params.append('search', filters.search)
    const query = params.toString()
    return this.request<any[]>(`/admin/contact_requests${query ? `?${query}` : ''}`)
  }

  async adminGetContactRequest(id: number) {
    return this.request<any>(`/admin/contact_requests/${id}`)
  }

  async adminUpdateContactRequest(id: number, data: { status?: string; notes?: string; handled_at?: string }) {
    return this.request<any>(`/admin/contact_requests/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ contact_request: data }),
    })
  }

  async adminGetNewsletterSubscriptions(filters?: { active?: string; search?: string }) {
    const params = new URLSearchParams()
    if (filters?.active) params.append('active', filters.active)
    if (filters?.search) params.append('search', filters.search)
    const query = params.toString()
    return this.request<any[]>(`/admin/newsletter_subscriptions${query ? `?${query}` : ''}`)
  }

  async adminExportNewsletterSubscriptions(filters?: { active?: string; search?: string }): Promise<Blob> {
    const params = new URLSearchParams()
    if (filters?.active) params.append('active', filters.active)
    if (filters?.search) params.append('search', filters.search)
    const query = params.toString()
    const url = `${this.baseURL}/admin/newsletter_subscriptions/export${query ? `?${query}` : ''}`
    
    const headers: HeadersInit = {}
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }

    const response = await fetch(url, {
      method: 'GET',
      headers,
    })

    if (!response.ok) {
      throw new Error('Failed to export newsletter subscriptions')
    }

    return response.blob()
  }

  async adminGetDashboard() {
    return this.request<any>('/admin/dashboard')
  }
}

export const apiClient = new ApiClient(API_BASE_URL)

