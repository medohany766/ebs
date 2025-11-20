export type Track = "executive" | "credentials" | "corporate"
export type Seniority = "entry" | "intermediate" | "senior" | "executive"
export type Segment =
  | "transformation-leadership"
  | "healthcare-excellence"
  | "sustainability-transition"
  | "financial-risk"

export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  duration: string
  price: number
  track: Track
  seniority: Seniority
  segment: Segment
  image?: string
  topics?: string[]
}

export const segments = {
  "transformation-leadership": {
    id: "transformation-leadership",
    name: "Transformation Leadership",
    subtitle: "Empowering Visionaries, Delivering Impact",
    description: "Re-engineering management for a new era of leadership where strategy, governance, and innovation align to build agile, sustainable, and high performing organisations.",
  },
  "healthcare-excellence": {
    id: "healthcare-excellence",
    name: "Healthcare and Medical Excellence",
    subtitle: "Pioneering Resilient Health & Medical Ecosystems.",
    description: "The Health Care Management Line empowers healthcare leaders to expertly balance innovation, sustainability, and crisis preparedness, equipping them to confidently shape the future of healthcare.",
  },
  "sustainability-transition": {
    id: "sustainability-transition",
    name: "Sustainability Transition",
    subtitle: "Where Leaders Master Sustainable Futures",
    description: "The Sustainability Line empowers leaders with UK Executive Education, delivering deep insights into ESG frameworks and sustainability reporting, and equipping them to lead ESG excellence confidently across their organisations",
  },
  "financial-risk": {
    id: "financial-risk",
    name: "Financial Risk Management",
    subtitle: "Confidence in Complexity: Mastering Risk, Delivering Growth",
    description: "The Risk Management Line equips financial leaders and institutional decision makers to navigate complexities like market volatility, asset portfolio resilience, and regulatory compliance, turning uncertainty into a driver of sector specific advantage through actionable frameworks and strategic foresight.",
  },
} as const

const rawCourseDatabase = [
  // Senior Executive Track
  {
    id: "strategic-leadership",
    title: "Strategic Leadership Foundations",
    description: "Master the core principles of executive leadership and organizational strategy.",
    instructor: "Dr. Michael Chen",
    image: "/course-placeholder.svg",
    track: "executive",
    seniority: "executive",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.8,
    reviews: 342,
    duration: "12 weeks",
    students: 1243,
    price: 4999,
    topics: ["Executive Strategy", "Organizational Leadership", "Stakeholder Management"],
  },
  {
    id: "executive-compensation",
    title: "Executive Compensation & Equity",
    description: "Learn advanced compensation strategies and equity management for C-level executives.",
    instructor: "Prof. Diana Lopez",
    image: "/course-placeholder.svg",
    track: "executive",
    seniority: "executive",
    segment: "financial-risk", // Added segment assignment
    rating: 4.9,
    reviews: 284,
    duration: "4 weeks",
    students: 856,
    price: 2999,
    topics: ["Compensation Strategy", "Equity Management", "Tax Planning"],
  },
  {
    id: "board-governance",
    title: "Board Governance & Oversight",
    description: "Understand board dynamics, fiduciary duties, and effective governance practices.",
    instructor: "James Richardson",
    image: "/course-placeholder.svg",
    track: "executive",
    seniority: "executive",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.7,
    reviews: 198,
    duration: "6 weeks",
    students: 542,
    price: 3499,
    topics: ["Board Dynamics", "Fiduciary Duties", "Compliance"],
  },
  {
    id: "mergers-acquisitions",
    title: "M&A Strategy and Execution",
    description: "Master the art of identifying, evaluating, and executing successful mergers and acquisitions.",
    instructor: "Dr. Victoria Grant",
    image: "/course-placeholder.svg",
    track: "executive",
    seniority: "executive",
    segment: "financial-risk", // Added segment assignment
    rating: 4.6,
    reviews: 215,
    duration: "8 weeks",
    students: 634,
    price: 3999,
    topics: ["M&A Strategy", "Due Diligence", "Integration Planning"],
  },

  // Micro Credentials Track
  {
    id: "digital-marketing",
    title: "Digital Marketing Specialist",
    description: "Learn SEO, content marketing, analytics, and campaign strategy.",
    instructor: "Sarah Mitchell",
    track: "credentials",
    seniority: "intermediate",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.7,
    reviews: 512,
    duration: "6 weeks",
    students: 2100,
    price: 1299,
    topics: ["SEO", "Content Marketing", "Analytics"],
  },
  {
    id: "data-analytics",
    title: "Data Analytics Professional",
    description: "Master SQL, Python, Tableau, and statistical analysis for data-driven decision making.",
    instructor: "Dr. Raj Patel",
    track: "credentials",
    seniority: "intermediate",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.8,
    reviews: 687,
    duration: "6 weeks",
    students: 1856,
    price: 1599,
    topics: ["SQL", "Python", "Tableau"],
  },
  {
    id: "project-management",
    title: "Project Management Essentials",
    description: "Learn Agile, risk management, stakeholder management, and budgeting fundamentals.",
    instructor: "Michael Torres",
    track: "credentials",
    seniority: "entry",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.6,
    reviews: 423,
    duration: "4 weeks",
    students: 1420,
    price: 899,
    topics: ["Agile", "Risk Management", "Budgeting"],
  },
  {
    id: "financial-planning",
    title: "Financial Planning & Analysis",
    description: "Learn financial modeling, forecasting, valuation, and risk analysis.",
    instructor: "Dr. Elizabeth Wong",
    track: "credentials",
    seniority: "intermediate",
    segment: "financial-risk", // Added segment assignment
    rating: 4.8,
    reviews: 356,
    duration: "6 weeks",
    students: 945,
    price: 1499,
    topics: ["Financial Modeling", "Forecasting", "Valuation"],
  },
  {
    id: "customer-success",
    title: "Customer Success Management",
    description: "Master retention strategy, onboarding, product knowledge, and communication.",
    instructor: "Alex Thompson",
    track: "credentials",
    seniority: "entry",
    segment: "healthcare-excellence", // Added segment assignment
    rating: 4.5,
    reviews: 298,
    duration: "4 weeks",
    students: 1100,
    price: 799,
    topics: ["Customer Retention", "Onboarding", "Communication"],
  },
  {
    id: "sales-leadership",
    title: "Strategic Sales Leadership",
    description: "Learn sales strategy, negotiation, deal structuring, and pipeline management.",
    instructor: "Robert Martinez",
    track: "credentials",
    seniority: "senior",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.7,
    reviews: 445,
    duration: "6 weeks",
    students: 876,
    price: 1399,
    topics: ["Sales Strategy", "Negotiation", "Pipeline Management"],
  },

  // Corporate Development Track
  {
    id: "org-assessment",
    title: "Organizational Assessment & Analysis",
    description: "Evaluate organizational strengths, weaknesses, and identify growth opportunities.",
    instructor: "Dr. Caroline Hughes",
    track: "corporate",
    seniority: "senior",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.6,
    reviews: 167,
    duration: "2 weeks",
    students: 423,
    price: 1999,
    topics: ["Organization", "Assessment", "Growth"],
  },
  {
    id: "growth-strategy",
    title: "Growth Strategy Development",
    description: "Create tailored growth strategies aligned with business goals and market conditions.",
    instructor: "Prof. James Anderson",
    track: "corporate",
    seniority: "senior",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.7,
    reviews: 189,
    duration: "2 weeks",
    students: 534,
    price: 2199,
    topics: ["Growth Strategy", "Market Analysis", "Planning"],
  },
  {
    id: "team-capability",
    title: "Team Capability Building",
    description: "Develop skills and competencies across your organization for sustained growth.",
    instructor: "Maria Gonzalez",
    track: "corporate",
    seniority: "intermediate",
    segment: "healthcare-excellence", // Added segment assignment
    rating: 4.5,
    reviews: 142,
    duration: "2 weeks",
    students: 378,
    price: 1799,
    topics: ["Team Development", "Capabilities", "Training"],
  },
  {
    id: "change-management",
    title: "Implementation & Change Management",
    description: "Execute strategies effectively with change management best practices.",
    instructor: "Dr. Peter Kumar",
    track: "corporate",
    seniority: "intermediate",
    segment: "transformation-leadership", // Added segment assignment
    rating: 4.6,
    reviews: 156,
    duration: "2 weeks",
    students: 412,
    price: 1899,
    topics: ["Change Management", "Implementation", "Leadership"],
  },
  {
    id: "performance-analytics",
    title: "Performance Metrics & Analytics",
    description: "Track progress and optimize outcomes with data-driven decision making.",
    instructor: "Sophie Bernard",
    track: "corporate",
    seniority: "intermediate",
    segment: "financial-risk", // Added segment assignment
    rating: 4.7,
    reviews: 173,
    duration: "1 week",
    students: 289,
    price: 999,
    topics: ["Metrics", "Analytics", "Performance"],
  },
  {
    id: "sustainability-planning",
    title: "Sustainability & Long-term Planning",
    description: "Ensure long-term success through strategic planning and continuous improvement.",
    instructor: "Dr. Thomas Wright",
    track: "corporate",
    seniority: "senior",
    segment: "sustainability-transition", // Added segment assignment
    rating: 4.8,
    reviews: 201,
    duration: "2 weeks",
    students: 567,
    price: 2299,
    topics: ["Sustainability", "Planning", "Improvement"],
  },
]

export const courseDatabase: Course[] = rawCourseDatabase.map(({ rating, reviews, students, ...course }) => course)

const trackSegmentOverrides: Partial<Record<Track, Segment[]>> = {
  executive: [
    "transformation-leadership",
    "healthcare-excellence",
    "sustainability-transition",
    "financial-risk",
  ],
  credentials: [
    "transformation-leadership",
    "healthcare-excellence",
    "sustainability-transition",
    "financial-risk",
  ],
}

export function filterCourses(
  courses: Course[],
  trackFilter?: Track,
  seniorityFilter?: Seniority,
  segmentFilter?: Segment,
): Course[] {
  const filtered = courses.filter((course) => {
    const matchTrack = !trackFilter || course.track === trackFilter
    const matchSeniority = !seniorityFilter || course.seniority === seniorityFilter
    const matchSegment = !segmentFilter || course.segment === segmentFilter
    return matchTrack && matchSeniority && matchSegment
  })
  return filtered || []
}

export function getSegmentsByTrack(track: Track): Segment[] {
  const trackCourses = courseDatabase.filter((course) => course.track === track)
  const uniqueSegments = [...new Set(trackCourses.map((course) => course.segment))]
  return trackSegmentOverrides[track] ?? uniqueSegments
}

export function getCourseById(id: string): Course | undefined {
  return courseDatabase.find((course) => course.id === id)
}
