export interface CourseDetail {
  id: string
  title: string
  description: string
  fullDescription: string
  instructor: string
  instructorBio: string
  instructorImage: string
  duration: string
  students: number
  rating: number
  reviews: number
  price: number
  learningOutcomes: string[]
  prerequisites: string[]
  modules: CourseModule[]
  resources: CourseResource[]
  testimonials: Testimonial[]
}

export interface CourseModule {
  number: number
  title: string
  duration: string
  topics: {
    name: string
    description: string
  }[]
}

export interface CourseResource {
  type: "pdf" | "video" | "tool" | "template"
  name: string
  description: string
}

export interface Testimonial {
  author: string
  role: string
  text: string
  rating: number
}

export const courseDetailsDatabase: { [key: string]: CourseDetail } = {
  "strategic-leadership": {
    id: "strategic-leadership",
    title: "Strategic Leadership Foundations",
    description: "Master the core principles of executive leadership and organizational strategy.",
    fullDescription:
      "Designed for senior executives and C-suite professionals, this comprehensive 12-week program provides an in-depth exploration of strategic leadership principles, organizational dynamics, and executive decision-making. Learn from industry veterans and gain practical frameworks applicable to your organization immediately.",
    instructor: "Dr. Michael Chen",
    instructorBio:
      "PhD in Business Administration with 20+ years of experience leading Fortune 500 companies across technology, finance, and healthcare sectors. Published author on organizational leadership and strategic management.",
    instructorImage: "MC",
    duration: "12 weeks",
    students: 1243,
    rating: 4.8,
    reviews: 342,
    price: 4999,
    prerequisites: [
      "5+ years of management experience",
      "Current or aspiring executive role",
      "Commitment to 8-10 hours per week",
    ],
    learningOutcomes: [
      "Develop and execute strategic business plans aligned with market dynamics",
      "Lead high-performing teams through organizational transformation",
      "Make data-driven executive decisions using advanced analytics",
      "Navigate complex organizational change and stakeholder management",
      "Build sustainable competitive advantages in your market",
      "Establish thought leadership and executive presence",
    ],
    modules: [
      {
        number: 1,
        title: "Strategic Leadership Foundations",
        duration: "3 weeks",
        topics: [
          { name: "Executive Leadership Principles", description: "Core competencies of effective executives" },
          { name: "Organizational Vision & Mission", description: "Creating compelling organizational narratives" },
          { name: "Strategic Thinking Frameworks", description: "Systems thinking and scenario planning" },
          { name: "Stakeholder Analysis", description: "Identifying and engaging key stakeholders" },
        ],
      },
      {
        number: 2,
        title: "Team Dynamics & Culture",
        duration: "3 weeks",
        topics: [
          { name: "Building High-Performance Teams", description: "Team composition and dynamics" },
          { name: "Organizational Culture Development", description: "Creating culture aligned with strategy" },
          { name: "Change Management Essentials", description: "Leading teams through transformation" },
          { name: "Executive Communication", description: "Communicating vision and strategy effectively" },
        ],
      },
      {
        number: 3,
        title: "Financial Acumen for Executives",
        duration: "2 weeks",
        topics: [
          { name: "Financial Analysis Fundamentals", description: "Reading and interpreting financial statements" },
          { name: "ROI Optimization Strategies", description: "Capital allocation and investment decisions" },
          { name: "Budget Strategy & Forecasting", description: "Long-term financial planning" },
          { name: "Shareholder Value Creation", description: "Maximizing returns for stakeholders" },
        ],
      },
      {
        number: 4,
        title: "Advanced Strategic Planning",
        duration: "2 weeks",
        topics: [
          { name: "Competitive Analysis", description: "Porter's Five Forces and beyond" },
          { name: "Growth Strategy Development", description: "Organic and inorganic growth options" },
          { name: "Digital Transformation Leadership", description: "Leading digital initiatives" },
          { name: "Risk Management at C-Level", description: "Enterprise risk identification and mitigation" },
        ],
      },
      {
        number: 5,
        title: "Executive Capstone Project",
        duration: "2 weeks",
        topics: [
          { name: "Strategic Plan Development", description: "Applying learnings to real business challenge" },
          { name: "Peer Review & Feedback", description: "Receiving insights from cohort members" },
          { name: "Presentation & Pitching", description: "Presenting strategy to stakeholders" },
          { name: "Implementation Roadmap", description: "Creating actionable next steps" },
        ],
      },
    ],
    resources: [
      {
        type: "pdf",
        name: "Strategic Planning Templates",
        description: "Ready-to-use templates for strategy development",
      },
      { type: "video", name: "Case Study Library", description: "10+ real-world executive case studies" },
      { type: "tool", name: "Financial Analysis Toolkit", description: "Excel models for financial evaluation" },
      { type: "template", name: "Change Management Guide", description: "Framework for organizational change" },
    ],
    testimonials: [
      {
        author: "John Smith",
        role: "CEO, Tech Startup",
        text: "This course transformed how I approach strategic decision-making. The frameworks alone are worth the investment.",
        rating: 5,
      },
      {
        author: "Maria Rodriguez",
        role: "COO, Fortune 500 Company",
        text: "The peer network and insights from Dr. Chen were invaluable. Highly recommend for aspiring executives.",
        rating: 5,
      },
      {
        author: "David Chang",
        role: "VP of Strategy",
        text: "Practical, relevant, and immediately applicable. The best leadership development program I've experienced.",
        rating: 4.5,
      },
    ],
  },

  "digital-marketing": {
    id: "digital-marketing",
    title: "Digital Marketing Specialist",
    description: "Learn SEO, content marketing, analytics, and campaign strategy.",
    fullDescription:
      "Master the essentials of modern digital marketing in this 6-week intensive course. From SEO and content strategy to analytics and paid advertising, you'll gain hands-on experience with industry-leading tools and techniques used by top brands worldwide.",
    instructor: "Sarah Mitchell",
    instructorBio:
      "Digital marketing strategist with 15+ years of experience. Led marketing campaigns for brands across tech, e-commerce, and SaaS. Certified in Google Analytics and HubSpot.",
    instructorImage: "SM",
    duration: "6 weeks",
    students: 2100,
    rating: 4.7,
    reviews: 512,
    price: 1299,
    prerequisites: [
      "Basic understanding of marketing",
      "Familiarity with social media",
      "Computer with spreadsheet software",
    ],
    learningOutcomes: [
      "Master SEO strategies to increase organic traffic",
      "Develop compelling content marketing campaigns",
      "Use analytics to measure and optimize marketing performance",
      "Execute successful paid advertising campaigns",
      "Build and analyze marketing funnels",
      "Create integrated digital marketing strategies",
    ],
    modules: [
      {
        number: 1,
        title: "Digital Marketing Foundations",
        duration: "1 week",
        topics: [
          { name: "Digital Ecosystem Overview", description: "Understanding digital channels and touchpoints" },
          { name: "Consumer Behavior Online", description: "How consumers interact with digital content" },
          { name: "Digital Strategy Planning", description: "Developing a comprehensive digital marketing plan" },
          { name: "Analytics Fundamentals", description: "Introduction to marketing metrics and KPIs" },
        ],
      },
      {
        number: 2,
        title: "SEO & Organic Search",
        duration: "1.5 weeks",
        topics: [
          { name: "SEO Basics", description: "How search engines work and ranking factors" },
          { name: "Keyword Research", description: "Finding high-opportunity keywords" },
          { name: "On-Page Optimization", description: "Optimizing content for search" },
          { name: "Link Building Strategies", description: "Building domain authority" },
        ],
      },
      {
        number: 3,
        title: "Content Marketing Strategy",
        duration: "1.5 weeks",
        topics: [
          { name: "Content Planning & Calendar", description: "Creating consistent content strategies" },
          { name: "Blog Writing & Optimization", description: "Writing engaging, optimized content" },
          { name: "Video & Visual Content", description: "Creating multimedia content" },
          { name: "Content Distribution", description: "Getting content in front of audiences" },
        ],
      },
      {
        number: 4,
        title: "Paid Advertising & Analytics",
        duration: "1.5 weeks",
        topics: [
          { name: "Google Ads & PPC", description: "Running paid search campaigns" },
          { name: "Social Media Advertising", description: "Facebook, Instagram, and LinkedIn ads" },
          { name: "Analytics & Measurement", description: "Tracking campaign performance" },
          { name: "Attribution & ROI", description: "Understanding marketing ROI" },
        ],
      },
      {
        number: 5,
        title: "Integration & Capstone",
        duration: "1 week",
        topics: [
          { name: "Marketing Automation", description: "Automating marketing workflows" },
          { name: "Campaign Optimization", description: "Testing and improving campaigns" },
          { name: "Case Study Analysis", description: "Learning from successful campaigns" },
          { name: "Your Digital Marketing Plan", description: "Creating your own marketing strategy" },
        ],
      },
    ],
    resources: [
      {
        type: "tool",
        name: "SEO Checklist",
        description: "Complete on-page SEO optimization checklist",
      },
      { type: "pdf", name: "Keyword Research Guide", description: "Step-by-step keyword research process" },
      { type: "template", name: "Content Calendar Template", description: "Ready-to-use content planning template" },
      { type: "video", name: "Analytics Deep Dive", description: "Video tutorials on Google Analytics" },
    ],
    testimonials: [
      {
        author: "Lisa Chen",
        role: "Marketing Manager",
        text: "This course gave me practical skills I use daily. Sarah's teaching style is engaging and her real-world examples are incredibly valuable.",
        rating: 5,
      },
      {
        author: "James Wilson",
        role: "Small Business Owner",
        text: "Worth every penny. I've already increased my organic traffic by 40% using what I learned.",
        rating: 5,
      },
      {
        author: "Emma Garcia",
        role: "Junior Marketer",
        text: "Perfect for someone starting in digital marketing. Covers all the essentials without being overwhelming.",
        rating: 4.5,
      },
    ],
  },

  "data-analytics": {
    id: "data-analytics",
    title: "Data Analytics Professional",
    description: "Master SQL, Python, Tableau, and statistical analysis for data-driven decision making.",
    fullDescription:
      "Become a data-driven professional in this comprehensive 6-week course. Learn SQL for data extraction, Python for analysis, Tableau for visualization, and statistical methods for insights. Includes hands-on projects with real datasets.",
    instructor: "Dr. Raj Patel",
    instructorBio:
      "Data scientist with 18+ years in analytics, having worked with Fortune 500 companies. PhD in Statistics. Author of 'Data Storytelling' and regular speaker at data conferences.",
    instructorImage: "RP",
    duration: "6 weeks",
    students: 1856,
    rating: 4.8,
    reviews: 687,
    price: 1599,
    prerequisites: [
      "Basic statistical knowledge",
      "Familiarity with spreadsheets",
      "Willingness to learn programming",
      "Access to SQL and Python environments",
    ],
    learningOutcomes: [
      "Extract and manipulate data using SQL queries",
      "Perform statistical analysis using Python",
      "Create compelling data visualizations in Tableau",
      "Apply statistical methods to real datasets",
      "Build predictive models for decision making",
      "Present data insights effectively to stakeholders",
    ],
    modules: [
      {
        number: 1,
        title: "Data Fundamentals & SQL",
        duration: "1.5 weeks",
        topics: [
          { name: "Data Types & Structures", description: "Understanding different data formats" },
          { name: "SQL Basics", description: "SELECT, WHERE, and basic queries" },
          { name: "Joins & Aggregations", description: "Combining data and summarizing results" },
          { name: "Advanced SQL", description: "Subqueries, window functions, and optimization" },
        ],
      },
      {
        number: 2,
        title: "Python for Data Analysis",
        duration: "1.5 weeks",
        topics: [
          { name: "Python Fundamentals", description: "Python basics for data work" },
          { name: "Pandas Library", description: "Data manipulation and analysis" },
          { name: "NumPy & Statistics", description: "Numerical computing and analysis" },
          { name: "Data Cleaning", description: "Handling missing data and outliers" },
        ],
      },
      {
        number: 3,
        title: "Statistical Methods",
        duration: "1 week",
        topics: [
          { name: "Descriptive Statistics", description: "Summarizing and exploring data" },
          { name: "Probability & Distributions", description: "Understanding probability concepts" },
          { name: "Hypothesis Testing", description: "Validating assumptions with statistics" },
          { name: "Correlation & Regression", description: "Finding relationships in data" },
        ],
      },
      {
        number: 4,
        title: "Data Visualization & Tableau",
        duration: "1 week",
        topics: [
          { name: "Visualization Principles", description: "Best practices in data visualization" },
          { name: "Tableau Basics", description: "Creating charts and dashboards" },
          { name: "Interactive Dashboards", description: "Building dynamic visualizations" },
          { name: "Storytelling with Data", description: "Presenting insights effectively" },
        ],
      },
      {
        number: 5,
        title: "Real-World Projects",
        duration: "1 week",
        topics: [
          { name: "Project 1: Sales Analysis", description: "Analyzing sales data end-to-end" },
          { name: "Project 2: Customer Analytics", description: "Segmenting and analyzing customers" },
          { name: "Project 3: Predictive Modeling", description: "Building predictive models" },
          { name: "Portfolio Building", description: "Preparing your data portfolio" },
        ],
      },
    ],
    resources: [
      {
        type: "tool",
        name: "SQL Query Templates",
        description: "Ready-to-use SQL queries for common tasks",
      },
      { type: "pdf", name: "Python Cheat Sheet", description: "Quick reference for Python data operations" },
      { type: "video", name: "Tableau Tutorial Series", description: "Video walkthroughs of Tableau features" },
      { type: "template", name: "Analysis Report Template", description: "Framework for presenting findings" },
    ],
    testimonials: [
      {
        author: "Michael Zhang",
        role: "Business Analyst",
        text: "Dr. Patel's course is comprehensive and practical. I've applied everything immediately at work.",
        rating: 5,
      },
      {
        author: "Sarah Johnson",
        role: "Operations Manager",
        text: "Best investment for my career development. The hands-on projects made learning real and applicable.",
        rating: 5,
      },
      {
        author: "David Kim",
        role: "Analyst",
        text: "Challenging but rewarding. Great pace and excellent instructor support throughout.",
        rating: 4.5,
      },
    ],
  },

  "project-management": {
    id: "project-management",
    title: "Project Management Essentials",
    description: "Learn Agile, risk management, stakeholder management, and budgeting fundamentals.",
    fullDescription:
      "Master the fundamentals of project management in this 4-week beginner-friendly course. Learn both traditional and Agile methodologies, stakeholder management, and practical budgeting techniques. Perfect for aspiring project managers or professionals managing projects.",
    instructor: "Michael Torres",
    instructorBio:
      "PMP-certified project manager with 12+ years of experience across tech, construction, and manufacturing. Specializes in Agile transformation and large-scale program management.",
    instructorImage: "MT",
    duration: "4 weeks",
    students: 1420,
    rating: 4.6,
    reviews: 423,
    price: 899,
    prerequisites: [
      "No prior project management experience required",
      "Basic understanding of business processes",
      "Ability to work with project management tools",
    ],
    learningOutcomes: [
      "Understand core project management principles and frameworks",
      "Apply Agile and traditional project methodologies",
      "Develop effective project plans and timelines",
      "Manage project stakeholders and communication",
      "Handle project budgets and resource allocation",
      "Identify and mitigate project risks",
    ],
    modules: [
      {
        number: 1,
        title: "Project Management Foundations",
        duration: "1 week",
        topics: [
          { name: "What is Project Management", description: "Core concepts and principles" },
          { name: "Project Lifecycle", description: "Initiation through closure" },
          { name: "Success Criteria", description: "Defining project success" },
          { name: "Stakeholder Identification", description: "Identifying project stakeholders" },
        ],
      },
      {
        number: 2,
        title: "Planning & Scheduling",
        duration: "1 week",
        topics: [
          { name: "Project Charter", description: "Creating project foundations" },
          { name: "Scope Management", description: "Defining what's in and out of project" },
          { name: "Work Breakdown Structure", description: "Breaking down project work" },
          { name: "Scheduling & Dependencies", description: "Creating project timelines" },
        ],
      },
      {
        number: 3,
        title: "Agile & Adaptive Methods",
        duration: "1 week",
        topics: [
          { name: "Agile Principles", description: "Understanding Agile philosophy" },
          { name: "Scrum Framework", description: "Implementing Scrum ceremonies and roles" },
          { name: "Kanban Basics", description: "Visual workflow management" },
          { name: "Hybrid Approaches", description: "Combining Agile and traditional methods" },
        ],
      },
      {
        number: 4,
        title: "Execution & Control",
        duration: "1 week",
        topics: [
          { name: "Budget & Cost Management", description: "Project financial management" },
          { name: "Risk Management", description: "Identifying, analyzing, and mitigating risks" },
          { name: "Quality Management", description: "Ensuring project deliverable quality" },
          { name: "Closing & Lessons Learned", description: "Project closure best practices" },
        ],
      },
    ],
    resources: [
      {
        type: "template",
        name: "Project Charter Template",
        description: "Complete project charter framework",
      },
      { type: "pdf", name: "Risk Management Guide", description: "Process for identifying and managing risks" },
      { type: "tool", name: "Project Schedule Template", description: "Excel-based scheduling tool" },
      { type: "video", name: "Agile Ceremonies Guide", description: "Video walkthrough of Scrum ceremonies" },
    ],
    testimonials: [
      {
        author: "Amanda Lee",
        role: "First-Time Project Manager",
        text: "Great introduction to PM. Michael makes it easy to understand complex concepts. Already using templates at work!",
        rating: 5,
      },
      {
        author: "Robert Brown",
        role: "Team Lead",
        text: "Practical and well-structured. The Agile section helped us transition our team to Scrum successfully.",
        rating: 4.5,
      },
      {
        author: "Patricia Martinez",
        role: "Program Coordinator",
        text: "Perfect balance of theory and practice. Highly recommend for anyone new to project management.",
        rating: 5,
      },
    ],
  },

  "financial-planning": {
    id: "financial-planning",
    title: "Financial Planning & Analysis",
    description: "Learn financial modeling, forecasting, valuation, and risk analysis.",
    fullDescription:
      "Become proficient in financial planning and analysis in this intensive 6-week course. Master financial modeling, forecasting techniques, valuation methods, and risk analysis. Designed for finance professionals and aspiring analysts.",
    instructor: "Dr. Elizabeth Wong",
    instructorBio:
      "CFO with 16+ years in financial planning and analysis. CFA charterholder. Former head of FP&A at major tech and finance companies. Published on financial modeling and corporate strategy.",
    instructorImage: "EW",
    duration: "6 weeks",
    students: 945,
    rating: 4.8,
    reviews: 356,
    price: 1499,
    prerequisites: [
      "Understanding of financial statements",
      "Proficiency with Excel",
      "Basic accounting knowledge",
      "Comfortable with financial concepts",
    ],
    learningOutcomes: [
      "Build comprehensive financial models",
      "Create accurate financial forecasts",
      "Apply multiple valuation methodologies",
      "Analyze financial risks and scenarios",
      "Present financial analysis to stakeholders",
      "Support strategic decision-making with financial insights",
    ],
    modules: [
      {
        number: 1,
        title: "Financial Modeling Fundamentals",
        duration: "1.5 weeks",
        topics: [
          { name: "Model Architecture", description: "Building well-structured models" },
          { name: "Income Statement Modeling", description: "Projecting P&L statements" },
          { name: "Balance Sheet & Cash Flow", description: "Modeling full financial statements" },
          { name: "Model Validation", description: "Testing and validating models" },
        ],
      },
      {
        number: 2,
        title: "Forecasting Techniques",
        duration: "1.5 weeks",
        topics: [
          { name: "Historical Analysis", description: "Analyzing historical trends" },
          { name: "Regression Analysis", description: "Statistical forecasting methods" },
          { name: "Scenario Planning", description: "Base case, upside, downside scenarios" },
          { name: "Sensitivity Analysis", description: "Understanding key drivers" },
        ],
      },
      {
        number: 3,
        title: "Valuation Methodologies",
        duration: "1 week",
        topics: [
          { name: "DCF Valuation", description: "Discounted cash flow analysis" },
          { name: "Comparable Company Analysis", description: "Relative valuation" },
          { name: "Precedent Transactions", description: "Historical transaction analysis" },
          { name: "Choosing Valuation Methods", description: "When to use each approach" },
        ],
      },
      {
        number: 4,
        title: "Risk & Performance Analysis",
        duration: "1 week",
        topics: [
          { name: "Variance Analysis", description: "Analyzing actual vs. forecast" },
          { name: "Risk Assessment", description: "Identifying financial risks" },
          { name: "KPI Development", description: "Creating performance metrics" },
          { name: "Stress Testing", description: "Testing model assumptions" },
        ],
      },
      {
        number: 5,
        title: "Capstone Projects",
        duration: "1 week",
        topics: [
          { name: "Company Valuation Project", description: "Full valuation exercise" },
          { name: "FP&A Case Study", description: "Real-world FP&A scenario" },
          { name: "Presentation Development", description: "Presenting financial analysis" },
          { name: "Model Best Practices", description: "Professional model standards" },
        ],
      },
    ],
    resources: [
      {
        type: "template",
        name: "3-Statement Model Template",
        description: "Complete integrated financial model",
      },
      { type: "pdf", name: "DCF Valuation Guide", description: "Step-by-step DCF methodology" },
      { type: "tool", name: "Sensitivity Analysis Tool", description: "Pre-built sensitivity tables" },
      { type: "video", name: "Financial Modeling Tutorials", description: "Video walkthroughs of model building" },
    ],
    testimonials: [
      {
        author: "Thomas Anderson",
        role: "Financial Analyst",
        text: "Dr. Wong's course elevated my modeling skills significantly. The case studies were particularly valuable.",
        rating: 5,
      },
      {
        author: "Jessica Lee",
        role: "Controller",
        text: "Comprehensive and rigorous. Perfect for anyone looking to master financial planning and analysis.",
        rating: 5,
      },
      {
        author: "Marcus Johnson",
        role: "CFO",
        text: "Excellent professional development. The forecasting techniques are immediately applicable.",
        rating: 4.5,
      },
    ],
  },

  "customer-success": {
    id: "customer-success",
    title: "Customer Success Management",
    description: "Master retention strategy, onboarding, product knowledge, and communication.",
    fullDescription:
      "Build a thriving customer success practice in this 4-week course. Learn retention strategies, effective onboarding processes, product knowledge transfer, and communication best practices. Ideal for CS professionals and business leaders.",
    instructor: "Alex Thompson",
    instructorBio:
      "VP of Customer Success with 14+ years building CS teams at fast-growing SaaS companies. Specializes in customer retention, team scaling, and revenue retention strategies.",
    instructorImage: "AT",
    duration: "4 weeks",
    students: 1100,
    rating: 4.5,
    reviews: 298,
    price: 799,
    prerequisites: [
      "Experience in customer-facing role",
      "Understanding of SaaS business model",
      "Interest in customer retention and success",
    ],
    learningOutcomes: [
      "Develop comprehensive onboarding programs",
      "Create customer retention strategies",
      "Build strong customer relationships",
      "Manage customer data and insights",
      "Communicate value and product benefits effectively",
      "Measure and improve customer success metrics",
    ],
    modules: [
      {
        number: 1,
        title: "CS Foundations & Strategy",
        duration: "1 week",
        topics: [
          { name: "What is Customer Success", description: "CS role and responsibilities" },
          { name: "Retention Economics", description: "LTV, churn, and retention metrics" },
          { name: "CS Strategy Development", description: "Building CS programs" },
          { name: "Customer Segmentation", description: "Tiering and targeting customers" },
        ],
      },
      {
        number: 2,
        title: "Onboarding Excellence",
        duration: "1 week",
        topics: [
          { name: "Onboarding Framework", description: "Effective onboarding structure" },
          { name: "Implementation Planning", description: "Planning successful implementations" },
          { name: "Knowledge Transfer", description: "Teaching customers your product" },
          { name: "First Value Realization", description: "Time-to-value optimization" },
        ],
      },
      {
        number: 3,
        title: "Retention & Growth",
        duration: "1 week",
        topics: [
          { name: "Health Scoring", description: "Predicting customer health" },
          { name: "Risk Mitigation", description: "Preventing customer churn" },
          { name: "Expansion Selling", description: "Growing within customers" },
          { name: "Customer Advocacy", description: "Building customer champions" },
        ],
      },
      {
        number: 4,
        title: "CS Operations & Metrics",
        duration: "1 week",
        topics: [
          { name: "CS Tools & Systems", description: "CS technology stack" },
          { name: "Data & Analytics", description: "Measuring CS impact" },
          { name: "Team Management", description: "Building and scaling CS teams" },
          { name: "Communication Strategies", description: "Effective customer communication" },
        ],
      },
    ],
    resources: [
      {
        type: "template",
        name: "Onboarding Checklist",
        description: "Complete customer onboarding checklist",
      },
      { type: "pdf", name: "CS Metrics Guide", description: "Key metrics and calculations" },
      { type: "tool", name: "Health Score Model", description: "Customer health scoring framework" },
      { type: "video", name: "CS Best Practices", description: "Video case studies and best practices" },
    ],
    testimonials: [
      {
        author: "Nicole Foster",
        role: "CS Manager",
        text: "Alex's practical approach transformed our onboarding process. Our churn decreased significantly!",
        rating: 5,
      },
      {
        author: "Kevin Martinez",
        role: "Customer Success Lead",
        text: "Great insights into CS metrics and retention. The frameworks are immediately applicable.",
        rating: 4.5,
      },
      {
        author: "Rachel Chen",
        role: "Business Owner",
        text: "Essential for anyone managing customer relationships. Highly practical and well-presented.",
        rating: 5,
      },
    ],
  },

  "sales-leadership": {
    id: "sales-leadership",
    title: "Strategic Sales Leadership",
    description: "Learn sales strategy, negotiation, deal structuring, and pipeline management.",
    fullDescription:
      "Master modern sales leadership in this 6-week course. Develop sophisticated sales strategies, master negotiation techniques, structure complex deals, and build high-performing sales teams. Designed for sales leaders and aspiring sales managers.",
    instructor: "Robert Martinez",
    instructorBio:
      "SVP of Sales with 17+ years leading enterprise sales organizations. Built $100M+ revenue operations. Expert in complex B2B sales and team leadership.",
    instructorImage: "RM",
    duration: "6 weeks",
    students: 876,
    rating: 4.7,
    reviews: 445,
    price: 1399,
    prerequisites: ["2+ years of sales experience", "Understanding of sales processes", "Interest in sales leadership"],
    learningOutcomes: [
      "Develop comprehensive sales strategies",
      "Master advanced negotiation techniques",
      "Structure and close complex deals",
      "Build and manage high-performing sales teams",
      "Optimize sales processes and pipelines",
      "Drive revenue growth and accountability",
    ],
    modules: [
      {
        number: 1,
        title: "Sales Strategy Fundamentals",
        duration: "1 week",
        topics: [
          { name: "Market & Competitive Analysis", description: "Understanding your market" },
          { name: "Sales Strategy Development", description: "Creating winning sales strategies" },
          { name: "Segmentation & Targeting", description: "Identifying best opportunities" },
          { name: "Territory Planning", description: "Optimizing territory coverage" },
        ],
      },
      {
        number: 2,
        title: "Advanced Selling Techniques",
        duration: "1.5 weeks",
        topics: [
          { name: "Consultative Selling", description: "Consultative approach to selling" },
          { name: "Discovery & Qualification", description: "Finding real opportunities" },
          { name: "Value Proposition", description: "Articulating customer value" },
          { name: "Objection Handling", description: "Overcoming sales objections" },
        ],
      },
      {
        number: 3,
        title: "Negotiation Mastery",
        duration: "1 week",
        topics: [
          { name: "Negotiation Psychology", description: "Understanding negotiation dynamics" },
          { name: "Preparation & Planning", description: "Winning before you negotiate" },
          { name: "Deal Structuring", description: "Creating win-win agreements" },
          { name: "Contract Negotiations", description: "Navigating legal complexities" },
        ],
      },
      {
        number: 4,
        title: "Pipeline & Sales Operations",
        duration: "1 week",
        topics: [
          { name: "Pipeline Management", description: "Forecasting and pipeline health" },
          { name: "Sales Process Optimization", description: "Improving sales effectiveness" },
          { name: "Sales Technology", description: "CRM and sales tools" },
          { name: "Metrics & Analytics", description: "Sales KPIs and analytics" },
        ],
      },
      {
        number: 5,
        title: "Team Leadership & Scaling",
        duration: "1.5 weeks",
        topics: [
          { name: "Building Sales Teams", description: "Hiring and onboarding" },
          { name: "Sales Coaching", description: "Developing sales skills" },
          { name: "Performance Management", description: "Managing sales performance" },
          { name: "Scaling Sales Organizations", description: "Growing sales teams" },
        ],
      },
    ],
    resources: [
      {
        type: "template",
        name: "Sales Strategy Template",
        description: "Complete sales strategy framework",
      },
      { type: "pdf", name: "Negotiation Playbook", description: "Negotiation tactics and strategies" },
      { type: "tool", name: "Deal Scorecard", description: "Deal analysis and scoring tool" },
      { type: "video", name: "Sales Leadership Series", description: "Video case studies and scenarios" },
    ],
    testimonials: [
      {
        author: "Diana Foster",
        role: "VP of Sales",
        text: "Robert's negotiation techniques have transformed how we structure deals. Highly recommended.",
        rating: 5,
      },
      {
        author: "Chris Wu",
        role: "Sales Director",
        text: "Comprehensive and practical. The leadership section alone is worth the investment.",
        rating: 5,
      },
      {
        author: "Lisa Anderson",
        role: "Sales Manager",
        text: "Great course for leveling up sales leadership skills. Clear frameworks and actionable insights.",
        rating: 4.5,
      },
    ],
  },
}

export function getCourseDetailById(id: string): CourseDetail | undefined {
  return courseDetailsDatabase[id]
}
