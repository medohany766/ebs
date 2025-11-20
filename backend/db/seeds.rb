# Clear existing data
Application.destroy_all
CourseResource.destroy_all
CourseTopic.destroy_all
CourseModule.destroy_all
CourseIndustryFocus.destroy_all
Course.destroy_all
IndustryFocus.destroy_all
BlogPost.destroy_all
Instructor.destroy_all
User.destroy_all

# Create admin user
admin = User.create!(
  email: 'admin@everest.edu',
  password: 'admin123',
  password_confirmation: 'admin123',
  name: 'Admin User',
  role: 'admin'
)

puts "Created admin user: #{admin.email}"

# Create instructors
instructors_data = [
  {
    name: "Dr. Michael Chen",
    title: "Professor of Strategic Leadership",
    bio: "PhD in Business Administration with 20+ years of experience leading Fortune 500 companies across technology, finance, and healthcare sectors. Published author on organizational leadership and strategic management.",
    email: "m.chen@everest.edu",
    specializations: [ "Strategic Leadership", "Organizational Strategy", "Executive Management" ],
    courses_count: 1,
    rating: 4.8,
    students_count: 1243
  },
  {
    name: "Prof. Diana Lopez",
    title: "Professor of Executive Compensation",
    bio: "Expert in executive compensation strategies with 15+ years advising C-suite executives on equity and compensation planning.",
    email: "d.lopez@everest.edu",
    specializations: [ "Compensation Strategy", "Equity Management", "Tax Planning" ],
    courses_count: 1,
    rating: 4.9,
    students_count: 856
  },
  {
    name: "Sarah Mitchell",
    title: "Digital Marketing Strategist",
    bio: "Digital marketing strategist with 15+ years of experience. Led marketing campaigns for brands across tech, e-commerce, and SaaS. Certified in Google Analytics and HubSpot.",
    email: "s.mitchell@everest.edu",
    specializations: [ "Digital Marketing", "SEO", "Content Strategy" ],
    courses_count: 1,
    rating: 4.7,
    students_count: 2100
  },
  {
    name: "Dr. Raj Patel",
    title: "Professor of Data Science",
    bio: "Data scientist with 18+ years in analytics, having worked with Fortune 500 companies. PhD in Statistics. Author of 'Data Storytelling' and regular speaker at data conferences.",
    email: "r.patel@everest.edu",
    specializations: [ "Data Analytics", "Python", "Statistical Analysis" ],
    courses_count: 1,
    rating: 4.8,
    students_count: 1856
  },
  {
    name: "Michael Torres",
    title: "Senior Project Management Consultant",
    bio: "PMP-certified project manager with 12+ years of experience across tech, construction, and manufacturing. Specializes in Agile transformation and large-scale program management.",
    email: "m.torres@everest.edu",
    specializations: [ "Project Management", "Agile", "Risk Management" ],
    courses_count: 1,
    rating: 4.6,
    students_count: 1420
  },
  {
    name: "Dr. Elizabeth Wong",
    title: "Chief Financial Officer & Professor",
    bio: "CFO with 16+ years in financial planning and analysis. CFA charterholder. Former head of FP&A at major tech and finance companies. Published on financial modeling and corporate strategy.",
    email: "e.wong@everest.edu",
    specializations: [ "Financial Planning", "Financial Modeling", "Valuation" ],
    courses_count: 1,
    rating: 4.8,
    students_count: 945
  },
  {
    name: "Alex Thompson",
    title: "VP of Customer Success",
    bio: "VP of Customer Success with 14+ years building CS teams at fast-growing SaaS companies. Specializes in customer retention, team scaling, and revenue retention strategies.",
    email: "a.thompson@everest.edu",
    specializations: [ "Customer Success", "Retention Strategy", "SaaS" ],
    courses_count: 1,
    rating: 4.5,
    students_count: 1100
  },
  {
    name: "Robert Martinez",
    title: "SVP of Sales",
    bio: "SVP of Sales with 17+ years leading enterprise sales organizations. Built $100M+ revenue operations. Expert in complex B2B sales and team leadership.",
    email: "r.martinez@everest.edu",
    specializations: [ "Sales Leadership", "Negotiation", "B2B Sales" ],
    courses_count: 1,
    rating: 4.7,
    students_count: 876
  }
]

instructors_data.each do |data|
  Instructor.create!(data)
end

puts "Created #{Instructor.count} instructors"

# Create industry focuses
industry_focuses_data = [
  {
    key: "healthcare",
    name: "Healthcare",
    description: "Driving transformation in the healthcare sector through climate risk mitigation, sustainable operations, embedding Green practises, and digital innovation to achieve inclusive and resilient care systems.",
    icon_name: "Heart"
  },
  {
    key: "financial",
    name: "Financial Services",
    description: "Empowering financial institutions to navigate the transition toward a sustainable global financial system through climate risk mitigation, green finance, and digital inclusion, aligned with evolving international regulatory frameworks.",
    icon_name: "Building2"
  },
  {
    key: "energy",
    name: "Energy & Mining",
    description: "Supporting the energy and mining sector in advancing climate action, embedding circular economy principles, and aligning with global ESG and sustainability frameworks to enable a low-carbon, future-ready economy.",
    icon_name: "Zap"
  },
  {
    key: "smes",
    name: "SMEs & Startups",
    description: "Enabling transformation within education and skills development through leadership cultivation, strategic innovation, and sustainable resilient capacity building.",
    icon_name: "Rocket"
  }
]

industry_focuses = industry_focuses_data.map do |data|
  IndustryFocus.create!(data)
end

puts "Created #{IndustryFocus.count} industry focuses"

# Create courses with modules and topics
# Strategic Leadership course
strategic_leadership = Course.create!(
  title: "Strategic Leadership Foundations",
  description: "Master the core principles of executive leadership and organizational strategy.",
  full_description: "Designed for senior executives and C-suite professionals, this comprehensive 12-week program provides an in-depth exploration of strategic leadership principles, organizational dynamics, and executive decision-making. Learn from industry veterans and gain practical frameworks applicable to your organization immediately.",
  instructor_name: "Dr. Michael Chen",
  track: "executive",
  seniority: "executive",
  segment: "transformation-leadership",
  duration: "12 weeks",
  price: 4999
)

# Add modules for strategic leadership
module1 = strategic_leadership.course_modules.create!(
  number: 1,
  title: "Strategic Leadership Foundations",
  duration: "3 weeks"
)

module1.course_topics.create!([
  { name: "Executive Leadership Principles", description: "Core competencies of effective executives" },
  { name: "Organizational Vision & Mission", description: "Creating compelling organizational narratives" },
  { name: "Strategic Thinking Frameworks", description: "Systems thinking and scenario planning" },
  { name: "Stakeholder Analysis", description: "Identifying and engaging key stakeholders" }
])

module2 = strategic_leadership.course_modules.create!(
  number: 2,
  title: "Team Dynamics & Culture",
  duration: "3 weeks"
)

module2.course_topics.create!([
  { name: "Building High-Performance Teams", description: "Team composition and dynamics" },
  { name: "Organizational Culture Development", description: "Creating culture aligned with strategy" },
  { name: "Change Management Essentials", description: "Leading teams through transformation" },
  { name: "Executive Communication", description: "Communicating vision and strategy effectively" }
])

# Digital Marketing course
digital_marketing = Course.create!(
  title: "Digital Marketing Specialist",
  description: "Learn SEO, content marketing, analytics, and campaign strategy.",
  full_description: "Master the essentials of modern digital marketing in this 6-week intensive course. From SEO and content strategy to analytics and paid advertising, you'll gain hands-on experience with industry-leading tools and techniques used by top brands worldwide.",
  instructor_name: "Sarah Mitchell",
  track: "credentials",
  seniority: "intermediate",
  segment: "transformation-leadership",
  duration: "6 weeks",
  price: 1299
)

digital_marketing.course_modules.create!(
  number: 1,
  title: "Digital Marketing Foundations",
  duration: "1 week"
).course_topics.create!([
  { name: "Digital Ecosystem Overview", description: "Understanding digital channels and touchpoints" },
  { name: "Consumer Behavior Online", description: "How consumers interact with digital content" }
])

# Data Analytics course
data_analytics = Course.create!(
  title: "Data Analytics Professional",
  description: "Master SQL, Python, Tableau, and statistical analysis for data-driven decision making.",
  full_description: "Become a data-driven professional in this comprehensive 6-week course. Learn SQL for data extraction, Python for analysis, Tableau for visualization, and statistical methods for insights. Includes hands-on projects with real datasets.",
  instructor_name: "Dr. Raj Patel",
  track: "credentials",
  seniority: "intermediate",
  segment: "transformation-leadership",
  duration: "6 weeks",
  price: 1599
)

# Add more courses (simplified for seed)
Course.create!([
  {
    title: "Executive Compensation & Equity",
    description: "Learn advanced compensation strategies and equity management for C-level executives.",
    full_description: "Comprehensive course on executive compensation.",
    instructor_name: "Prof. Diana Lopez",
    track: "executive",
    seniority: "executive",
    segment: "financial-risk",
    duration: "4 weeks",
    price: 2999
  },
  {
    title: "Project Management Essentials",
    description: "Learn Agile, risk management, stakeholder management, and budgeting fundamentals.",
    full_description: "Master the fundamentals of project management.",
    instructor_name: "Michael Torres",
    track: "credentials",
    seniority: "entry",
    segment: "transformation-leadership",
    duration: "4 weeks",
    price: 899
  },
  {
    title: "Financial Planning & Analysis",
    description: "Learn financial modeling, forecasting, valuation, and risk analysis.",
    full_description: "Become proficient in financial planning and analysis.",
    instructor_name: "Dr. Elizabeth Wong",
    track: "credentials",
    seniority: "intermediate",
    segment: "financial-risk",
    duration: "6 weeks",
    price: 1499
  }
])

puts "Created #{Course.count} courses"

# Create blog posts
blog_posts_data = [
  {
    title: "The Future of Transformational Leadership in 2025",
    slug: "future-of-transformational-leadership",
    excerpt: "Explore how transformational leadership is evolving in the modern business landscape and what it means for executives.",
    content: "# The Future of Transformational Leadership in 2025\n\nTransformational leadership has become more critical than ever in today's rapidly changing business environment.",
    author: "Dr. Sarah Mitchell",
    author_role: "Professor of Leadership Studies",
    author_image_path: "/professional-woman-diverse.png",
    category: "Leadership",
    tags: [ "Leadership", "Transformation", "Management" ],
    read_time: 5,
    featured: true,
    published_at: 1.week.ago,
    image_path: "/business-leadership.png"
  },
  {
    title: "Healthcare Innovation in the Digital Age",
    slug: "healthcare-innovation-digital-age",
    excerpt: "How digital technologies are revolutionizing healthcare delivery and medical education.",
    content: "# Healthcare Innovation in the Digital Age\n\nThe healthcare industry is undergoing a massive transformation.",
    author: "Dr. James Chen",
    author_role: "Healthcare Innovation Specialist",
    author_image_path: "/professional-man.jpg",
    category: "Healthcare",
    tags: [ "Healthcare", "Innovation", "Technology" ],
    read_time: 6,
    featured: true,
    published_at: 2.weeks.ago,
    image_path: "/healthcare-technology-integration.png"
  },
  {
    title: "Sustainable Business Practices for 2025",
    slug: "sustainable-business-practices-2025",
    excerpt: "A comprehensive guide to implementing sustainability in your organization's strategy.",
    content: "# Sustainable Business Practices for 2025\n\nSustainability is no longer optional—it's a business imperative.",
    author: "Maria Rodriguez",
    author_role: "Sustainability Consultant",
    author_image_path: "/professional-woman-diverse.png",
    category: "Sustainability",
    tags: [ "Sustainability", "ESG", "Strategy" ],
    read_time: 7,
    featured: false,
    published_at: 3.weeks.ago,
    image_path: "/sustainable-business.png"
  }
]

blog_posts_data.each do |data|
  image_path = data.delete(:image_path)
  author_image_path = data.delete(:author_image_path)

  post = BlogPost.create!(data)

  if image_path
    # Images are in the frontend public directory (parent directory)
    frontend_public_path = Rails.root.parent.join("public", image_path.delete_prefix("/"))
    if File.exist?(frontend_public_path)
      post.image.attach(
        io: File.open(frontend_public_path),
        filename: File.basename(image_path)
      )
    end
  end

  if author_image_path
    # Images are in the frontend public directory (parent directory)
    frontend_public_path = Rails.root.parent.join("public", author_image_path.delete_prefix("/"))
    if File.exist?(frontend_public_path)
      post.author_image.attach(
        io: File.open(frontend_public_path),
        filename: File.basename(author_image_path)
      )
    end
  end
end

puts "Created #{BlogPost.count} blog posts"

# Create sample applications
Application.create!([
  {
    first_name: "Sarah",
    last_name: "Johnson",
    email: "sarah.johnson@techcorp.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc",
    position: "Senior Manager",
    message: "I'm interested in advancing my leadership skills to prepare for an executive role.",
    course_name: "Strategic Leadership Excellence",
    course: strategic_leadership,
    status: "pending",
    submitted_at: 1.day.ago
  },
  {
    first_name: "Michael",
    last_name: "Chen",
    email: "m.chen@innovate.io",
    phone: "+1 (555) 234-5678",
    company: "Innovate Solutions",
    position: "Product Director",
    message: "Looking to enhance my strategic thinking and decision-making capabilities.",
    course_name: "Advanced Financial Strategy",
    status: "contacted",
    submitted_at: 2.days.ago,
    contacted_at: 1.day.ago,
    notes: "Scheduled call for Jan 18th"
  }
])

puts "Created #{Application.count} applications"

# Create sample consultations
Consultation.create!([
  {
    full_name: "John Smith",
    work_email: "john.smith@company.com",
    company_name: "Tech Corp",
    industry: "Technology",
    company_size: "101-250 employees",
    interested_in: [ "leadership", "digital" ],
    preferred_time: "Morning",
    status: "pending",
    submitted_at: 1.day.ago
  }
])

puts "Created #{Consultation.count} consultations"

puts "\nSeed data created successfully!"
puts "Admin login: admin@everest.edu / admin123"
